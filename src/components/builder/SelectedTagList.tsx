"use client";

import { ChevronUp, ChevronDown, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CATEGORY_LABELS } from "@/lib/tags";
import type { Tag } from "@/types/tags";

type SelectedTagListProps = {
  tags: Tag[];
  selectedIds: string[];
  onReorder: (ids: string[]) => void;
  onRemove: (id: string) => void;
};

export default function SelectedTagList({
  tags,
  selectedIds,
  onReorder,
  onRemove,
}: SelectedTagListProps) {
  const selectedTags = selectedIds
    .map((id) => tags.find((t) => t.id === id))
    .filter((t): t is Tag => t !== undefined);

  function moveUp(index: number) {
    if (index === 0) return;
    const newIds = [...selectedIds];
    [newIds[index - 1], newIds[index]] = [newIds[index], newIds[index - 1]];
    onReorder(newIds);
  }

  function moveDown(index: number) {
    if (index === selectedIds.length - 1) return;
    const newIds = [...selectedIds];
    [newIds[index], newIds[index + 1]] = [newIds[index + 1], newIds[index]];
    onReorder(newIds);
  }

  if (selectedTags.length === 0) {
    return (
      <section>
        <h2 className="text-[15px] font-medium mb-3">選択済みタグ</h2>
        <div className="rounded-lg bg-muted/30 py-8 text-center">
          <p className="text-[13px] text-muted-foreground">
            タグを選択してください
          </p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2 className="text-[15px] font-medium mb-3">
        選択済みタグ
        <span className="ml-2 text-[12px] text-muted-foreground font-normal">
          {selectedTags.length}個
        </span>
      </h2>
      <div className="space-y-0.5">
        {selectedTags.map((tag, index) => (
          <div
            key={tag.id}
            className="group flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-accent/50"
          >
            <span className="w-5 shrink-0 text-[12px] text-muted-foreground text-right">
              {index + 1}.
            </span>
            <span className="flex-1 text-[13px] truncate">{tag.name}</span>
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0 shrink-0">
              {CATEGORY_LABELS[tag.category]}
            </Badge>
            <div className="flex items-center gap-0.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity md:opacity-100 md:transition-none">
              <button
                onClick={() => moveUp(index)}
                disabled={index === 0}
                className="rounded p-1 text-muted-foreground hover:text-foreground hover:bg-accent disabled:opacity-30"
              >
                <ChevronUp className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => moveDown(index)}
                disabled={index === selectedIds.length - 1}
                className="rounded p-1 text-muted-foreground hover:text-foreground hover:bg-accent disabled:opacity-30"
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => onRemove(tag.id)}
                className="rounded p-1 text-muted-foreground hover:text-destructive hover:bg-accent"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
