"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import TagBrowser from "@/components/tags/TagBrowser";
import SelectedTagList from "@/components/builder/SelectedTagList";
import OutputConfig from "@/components/builder/OutputConfig";
import GenerateButton from "@/components/builder/GenerateButton";
import OutputPreview from "@/components/output/OutputPreview";
import TerminalCommand from "@/components/output/TerminalCommand";
import {
  generateClaudeMd,
  saveToDirectory,
  saveWithFilePicker,
  openAntigravity,
  loadCustomTags,
  addCustomTag,
  deleteCustomTag,
} from "@/lib/tags";
import tagsData from "@/data/tags.json";
import type { Tag, TagCategory, GenerationResult } from "@/types/tags";

const builtinTags = tagsData.tags as Tag[];

export default function Home() {
  const [customTags, setCustomTags] = useState<Tag[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<TagCategory | "all" | "custom">("all");
  const [fileName, setFileName] = useState("CLAUDE.md");
  const [savePath, setSavePath] = useState("");
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [dirName, setDirName] = useState("");
  const dirHandleRef = useRef<FileSystemDirectoryHandle | null>(null);

  useEffect(() => {
    setCustomTags(loadCustomTags());
  }, []);

  const allTags = useMemo(
    () => [...builtinTags, ...customTags],
    [customTags]
  );

  const customTagIds = useMemo(
    () => new Set(customTags.map((t) => t.id)),
    [customTags]
  );

  function handleApplyPreset(tagIds: string[]) {
    setSelectedIds(tagIds);
    setResult(null);
    setSaveStatus(null);
  }

  function handleAddCustomTag(tag: Tag) {
    const updated = addCustomTag(tag);
    setCustomTags(updated);
  }

  function handleDeleteCustomTag(id: string) {
    const updated = deleteCustomTag(id);
    setCustomTags(updated);
    setSelectedIds((prev) => prev.filter((x) => x !== id));
    setResult(null);
  }

  function handleToggleTag(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setResult(null);
    setSaveStatus(null);
  }

  function handleReorder(ids: string[]) {
    setSelectedIds(ids);
    setResult(null);
    setSaveStatus(null);
  }

  function handleRemove(id: string) {
    setSelectedIds((prev) => prev.filter((x) => x !== id));
    setResult(null);
    setSaveStatus(null);
  }

  function handleDirectoryPicked(handle: FileSystemDirectoryHandle, name: string) {
    dirHandleRef.current = handle;
    setDirName(name);
    setResult(null);
    setSaveStatus(null);
  }

  async function handleGenerate() {
    setValidationError(null);
    setSaveStatus(null);

    if (selectedIds.length === 0) {
      setValidationError("少なくとも1つのタグを選択してください");
      return;
    }

    if (!fileName.trim()) {
      setValidationError("ファイル名を入力してください");
      return;
    }

    const name = fileName.endsWith(".md") ? fileName : `${fileName}.md`;
    setFileName(name);

    const generated = generateClaudeMd(allTags, selectedIds, {
      fileName: name,
      savePath: savePath.trim() || ".",
      dirHandle: dirHandleRef.current,
    });

    setResult(generated);

    // フォルダがGUIで選択済みの場合はそのまま保存
    if (dirHandleRef.current) {
      const ok = await saveToDirectory(generated.content, name, dirHandleRef.current);
      setSaveStatus(
        ok
          ? `${name} を ${dirName} に保存しました`
          : "保存に失敗しました"
      );
    } else {
      // 未選択の場合はネイティブの「名前を付けて保存」ダイアログを表示
      const ok = await saveWithFilePicker(generated.content, name);
      setSaveStatus(
        ok
          ? `${name} を保存しました`
          : "保存がキャンセルされました"
      );
    }

    if (savePath.trim().startsWith("/")) {
      openAntigravity(savePath.trim());
    }
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar onApplyPreset={handleApplyPreset} selectedIds={selectedIds} />
      <main className="flex-1 overflow-auto">
        <div className="mx-auto max-w-3xl px-5 md:px-8 lg:px-0">
          <Header />
          <div className="space-y-8 pb-16">
            <TagBrowser
              tags={allTags}
              customTagIds={customTagIds}
              selectedIds={selectedIds}
              searchQuery={searchQuery}
              activeCategory={activeCategory}
              onSearchChange={setSearchQuery}
              onCategoryChange={setActiveCategory}
              onToggleTag={handleToggleTag}
              onAddCustomTag={handleAddCustomTag}
              onDeleteCustomTag={handleDeleteCustomTag}
            />

            <SelectedTagList
              tags={allTags}
              selectedIds={selectedIds}
              onReorder={handleReorder}
              onRemove={handleRemove}
            />

            <OutputConfig
              fileName={fileName}
              savePath={savePath}
              hasDirHandle={dirHandleRef.current !== null}
              dirName={dirName}
              onFileNameChange={(name) => {
                setFileName(name);
                setResult(null);
                setSaveStatus(null);
              }}
              onSavePathChange={(path) => {
                setSavePath(path);
                setResult(null);
                setSaveStatus(null);
              }}
              onDirectoryPicked={handleDirectoryPicked}
              onClearDirHandle={() => {
                dirHandleRef.current = null;
                setDirName("");
                setResult(null);
                setSaveStatus(null);
              }}
            />

            <GenerateButton
              disabled={selectedIds.length === 0}
              validationError={validationError}
              onGenerate={handleGenerate}
            />

            {saveStatus && (
              <p className={`text-[13px] ${saveStatus.includes("失敗") ? "text-destructive" : "text-muted-foreground"}`}>
                {saveStatus}
              </p>
            )}

            {result && (
              <div className="space-y-4">
                <OutputPreview content={result.content} fileName={result.fileName} />
                <TerminalCommand command={result.terminalCommand} />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
