"use client";

import { useState } from "react";
import { ChevronRight, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CATEGORY_LABELS } from "@/lib/tags";
import TagPreview from "./TagPreview";
import type { Tag } from "@/types/tags";

type TagItemProps = {
  tag: Tag;
  selected: boolean;
  isCustom: boolean;
  onToggle: (id: string) => void;
  onDelete?: (id: string) => void;
};

export default function TagItem({ tag, selected, isCustom, onToggle, onDelete }: TagItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="group">
      <div
        className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-accent/50"
        onClick={() => onToggle(tag.id)}
      >
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onToggle(tag.id)}
          className="h-3.5 w-3.5 shrink-0 rounded border-border accent-primary"
          onClick={(e) => e.stopPropagation()}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-medium">{tag.name}</span>
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
              {CATEGORY_LABELS[tag.category]}
            </Badge>
            {isCustom && (
              <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                カスタム
              </Badge>
            )}
          </div>
          <p className="mt-0.5 truncate text-[12px] text-muted-foreground">
            {tag.description}
          </p>
        </div>
        <div className="flex items-center gap-0.5 shrink-0">
          {isCustom && onDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirmDelete) {
                  onDelete(tag.id);
                } else {
                  setConfirmDelete(true);
                  setTimeout(() => setConfirmDelete(false), 3000);
                }
              }}
              className={`rounded p-1 opacity-0 group-hover:opacity-100 transition-opacity ${
                confirmDelete
                  ? "text-destructive opacity-100"
                  : "text-muted-foreground hover:text-destructive hover:bg-accent"
              }`}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(!expanded);
            }}
            className="shrink-0 rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <ChevronRight
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                expanded ? "rotate-90" : ""
              }`}
            />
          </button>
        </div>
      </div>
      {confirmDelete && (
        <p className="px-3 text-[11px] text-destructive">
          もう一度クリックで削除
        </p>
      )}
      {expanded && <TagPreview content={tag.content} />}
    </div>
  );
}
