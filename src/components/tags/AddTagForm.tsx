"use client";

import { useState } from "react";
import { Plus, X, FileUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CATEGORY_LABELS } from "@/lib/tags";
import type { Tag, TagCategory } from "@/types/tags";

const categoryOptions: TagCategory[] = ["agent", "rule", "workflow", "stack", "style"];

type AddTagFormProps = {
  onAdd: (tag: Tag) => void;
};

export default function AddTagForm({ onAdd }: AddTagFormProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<TagCategory>("rule");
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  function reset() {
    setName("");
    setDescription("");
    setCategory("rule");
    setContent("");
    setError(null);
  }

  function handleSubmit() {
    if (!name.trim()) {
      setError("名前を入力してください");
      return;
    }
    if (!content.trim()) {
      setError("内容を入力してください");
      return;
    }

    const tag: Tag = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      description: description.trim() || name.trim(),
      category,
      content: content.trim(),
    };

    onAdd(tag);
    reset();
    setOpen(false);
  }

  async function handleFileImport() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".md,.txt";
    input.multiple = true;
    input.onchange = async () => {
      const files = input.files;
      if (!files || files.length === 0) return;

      if (files.length === 1) {
        // 1ファイルの場合はフォームに読み込む
        const file = files[0];
        const text = await file.text();
        setContent(text);
        if (!name.trim()) {
          setName(file.name.replace(/\.(md|txt)$/, ""));
        }
      } else {
        // 複数ファイルの場合は一括でタグとして追加
        for (const file of Array.from(files)) {
          const text = await file.text();
          const tagName = file.name.replace(/\.(md|txt)$/, "");
          const tag: Tag = {
            id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name: tagName,
            description: tagName,
            category,
            content: text.trim(),
          };
          onAdd(tag);
        }
        reset();
        setOpen(false);
      }
    };
    input.click();
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-[13px] text-muted-foreground hover:bg-accent/50 hover:text-foreground"
      >
        <Plus className="h-3.5 w-3.5" />
        カスタムタグを追加
      </button>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium">カスタムタグを追加</span>
        <button
          onClick={() => {
            reset();
            setOpen(false);
          }}
          className="rounded p-1 text-muted-foreground hover:text-foreground hover:bg-accent"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="space-y-1.5">
        <Label className="text-[13px]">名前</Label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="My Custom Rule"
          className="text-[13px] h-9"
        />
      </div>

      <div className="space-y-1.5">
        <Label className="text-[13px]">説明（任意）</Label>
        <Input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="タグの説明..."
          className="text-[13px] h-9"
        />
      </div>

      <div className="space-y-1.5">
        <Label className="text-[13px]">カテゴリ</Label>
        <div className="flex flex-wrap gap-1.5">
          {categoryOptions.map((cat) => (
            <Button
              key={cat}
              type="button"
              variant={category === cat ? "default" : "ghost"}
              size="sm"
              onClick={() => setCategory(cat)}
              className="h-7 text-[12px] px-2.5"
            >
              {CATEGORY_LABELS[cat]}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-[13px]">内容（Markdown）</Label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleFileImport}
            className="h-7 text-[12px] px-2"
          >
            <FileUp className="mr-1 h-3 w-3" />
            .mdを読み込む
          </Button>
        </div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="# タイトル&#10;&#10;ここにMarkdown内容を入力..."
          rows={8}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 font-mono text-[12px] leading-relaxed text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 resize-y"
        />
      </div>

      {error && <p className="text-[12px] text-destructive">{error}</p>}

      <Button onClick={handleSubmit} className="w-full h-9 text-[13px]">
        <Plus className="mr-1.5 h-3.5 w-3.5" />
        追加
      </Button>
    </div>
  );
}
