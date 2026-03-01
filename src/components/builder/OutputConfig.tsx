"use client";

import { useState, useEffect } from "react";
import { FolderOpen, Check, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { pickDirectory } from "@/lib/tags";

type OutputConfigProps = {
  fileName: string;
  savePath: string;
  hasDirHandle: boolean;
  dirName: string;
  onFileNameChange: (name: string) => void;
  onSavePathChange: (path: string) => void;
  onDirectoryPicked: (handle: FileSystemDirectoryHandle, name: string) => void;
  onClearDirHandle: () => void;
};

export default function OutputConfig({
  fileName,
  savePath,
  hasDirHandle,
  dirName,
  onFileNameChange,
  onSavePathChange,
  onDirectoryPicked,
  onClearDirHandle,
}: OutputConfigProps) {
  const [supportsDirectoryPicker, setSupportsDirectoryPicker] = useState(false);
  const [browseError, setBrowseError] = useState<string | null>(null);

  useEffect(() => {
    setSupportsDirectoryPicker("showDirectoryPicker" in window);
  }, []);

  async function handleBrowse() {
    setBrowseError(null);
    if (!supportsDirectoryPicker) {
      setBrowseError(
        "このブラウザはフォルダ選択に対応していません。Chrome または Edge をお使いください。"
      );
      return;
    }
    const result = await pickDirectory();
    if (result) {
      onDirectoryPicked(result.handle, result.name);
    }
  }

  return (
    <section>
      <h2 className="text-[15px] font-medium mb-3">出力設定</h2>
      <div className="rounded-lg border border-border bg-card p-4 space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="fileName" className="text-[13px]">
            ファイル名
          </Label>
          <Input
            id="fileName"
            value={fileName}
            onChange={(e) => onFileNameChange(e.target.value)}
            placeholder="CLAUDE.md"
            className="text-[13px] h-9"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-[13px]">保存先フォルダ</Label>
          <div className="flex gap-2 items-center">
            <Button
              type="button"
              variant={hasDirHandle ? "default" : "outline"}
              size="sm"
              onClick={handleBrowse}
              className="h-9 px-3 shrink-0"
            >
              {hasDirHandle ? (
                <Check className="mr-1.5 h-3.5 w-3.5" />
              ) : (
                <FolderOpen className="mr-1.5 h-3.5 w-3.5" />
              )}
              <span className="text-[13px]">
                {hasDirHandle ? "変更" : "フォルダを選択"}
              </span>
            </Button>
            {hasDirHandle && (
              <>
                <span className="text-[13px] font-mono text-muted-foreground truncate">
                  {dirName}
                </span>
                <button
                  onClick={onClearDirHandle}
                  className="shrink-0 rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>
          {browseError ? (
            <p className="text-[11px] text-destructive">{browseError}</p>
          ) : (
            <p className="text-[11px] text-muted-foreground">
              {hasDirHandle
                ? "生成時にこのフォルダへ直接保存します"
                : "未選択の場合、生成時に保存ダイアログが開きます"}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="savePath" className="text-[13px]">
            Antigravityで開くパス（任意）
          </Label>
          <Input
            id="savePath"
            value={savePath}
            onChange={(e) => onSavePathChange(e.target.value)}
            placeholder="/Users/you/projects/my-app"
            className="text-[13px] h-9 font-mono"
          />
          <p className="text-[11px] text-muted-foreground">
            {savePath.trim().startsWith("/")
              ? "生成後にAntigravityでこのパスを開きます"
              : "フルパス（/から始まる）を入力するとAntigravityで開けます"}
          </p>
        </div>
      </div>
    </section>
  );
}
