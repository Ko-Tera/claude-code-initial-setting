/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Tag, TagCategory, OutputConfig, GenerationResult } from "@/types/tags";

export function filterTags(
  tags: Tag[],
  searchQuery: string,
  category: TagCategory | "all"
): Tag[] {
  return tags.filter((tag) => {
    const matchesCategory = category === "all" || tag.category === category;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !query ||
      tag.name.toLowerCase().includes(query) ||
      tag.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

export function generateClaudeMd(
  tags: Tag[],
  selectedIds: string[],
  config: OutputConfig
): GenerationResult {
  const selectedTags = selectedIds
    .map((id) => tags.find((t) => t.id === id))
    .filter((t): t is Tag => t !== undefined);

  // プロンプトヘッダー
  const header = [
    "# プロジェクトルール",
    "",
    "以下のルールと規約を厳密に遵守して開発を行ってください。",
    "",
    "## 適用ルール一覧",
    ...selectedTags.map((t) => `- ${t.name} — ${t.description}`),
  ].join("\n");

  // タグ内容を結合
  const body = selectedTags.map((t) => t.content.trim()).join("\n\n---\n\n");

  // 統合
  const content = `${header}\n\n---\n\n${body}`;

  const fullPath = config.savePath.endsWith("/")
    ? `${config.savePath}${config.fileName}`
    : `${config.savePath}/${config.fileName}`;

  const terminalCommand = `cd ${config.savePath} && claude`;

  return {
    content,
    fileName: config.fileName,
    fullPath,
    terminalCommand,
  };
}

export function downloadFile(content: string, fileName: string) {
  const blob = new Blob([content], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

export async function saveToDirectory(
  content: string,
  fileName: string,
  dirHandle: FileSystemDirectoryHandle
): Promise<boolean> {
  try {
    const fileHandle = await dirHandle.getFileHandle(fileName, { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(content);
    await writable.close();
    return true;
  } catch {
    return false;
  }
}


export async function pickDirectory(): Promise<{
  handle: FileSystemDirectoryHandle;
  name: string;
} | null> {
  try {
    const handle = await (window as any).showDirectoryPicker({ mode: "readwrite" });
    return { handle, name: handle.name };
  } catch {
    return null;
  }
}

export async function saveWithFilePicker(
  content: string,
  suggestedName: string
): Promise<boolean> {
  try {
    const handle = await (window as any).showSaveFilePicker({
      suggestedName,
      types: [
        {
          description: "Markdown",
          accept: { "text/markdown": [".md"] },
        },
      ],
    });
    const writable = await handle.createWritable();
    await writable.write(content);
    await writable.close();
    return true;
  } catch {
    return false;
  }
}

export function openAntigravity(dirPath: string) {
  const resolved = dirPath.startsWith("~")
    ? dirPath
    : dirPath;
  window.location.href = `antigravity://file${resolved.startsWith("/") ? "" : "/"}${encodeURI(resolved)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export const CATEGORY_LABELS: Record<TagCategory | "all" | "custom", string> = {
  all: "すべて",
  agent: "エージェント",
  rule: "ルール",
  workflow: "ワークフロー",
  stack: "スタック",
  style: "スタイル",
  custom: "カスタム",
};

const CUSTOM_TAGS_KEY = "claude-code-custom-tags";

export function loadCustomTags(): Tag[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CUSTOM_TAGS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomTags(tags: Tag[]) {
  localStorage.setItem(CUSTOM_TAGS_KEY, JSON.stringify(tags));
}

export function addCustomTag(tag: Tag): Tag[] {
  const existing = loadCustomTags();
  const updated = [...existing, tag];
  saveCustomTags(updated);
  return updated;
}

export function deleteCustomTag(id: string): Tag[] {
  const existing = loadCustomTags();
  const updated = existing.filter((t) => t.id !== id);
  saveCustomTags(updated);
  return updated;
}
