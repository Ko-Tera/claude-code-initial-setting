"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CATEGORY_LABELS, filterTags } from "@/lib/tags";
import TagItem from "./TagItem";
import AddTagForm from "./AddTagForm";
import type { Tag, TagCategory } from "@/types/tags";

type FilterCategory = TagCategory | "all" | "custom";

type TagBrowserProps = {
  tags: Tag[];
  customTagIds: Set<string>;
  selectedIds: string[];
  searchQuery: string;
  activeCategory: FilterCategory;
  onSearchChange: (query: string) => void;
  onCategoryChange: (category: FilterCategory) => void;
  onToggleTag: (id: string) => void;
  onAddCustomTag: (tag: Tag) => void;
  onDeleteCustomTag: (id: string) => void;
};

const categories: FilterCategory[] = [
  "all",
  "agent",
  "rule",
  "workflow",
  "stack",
  "style",
  "custom",
];

export default function TagBrowser({
  tags,
  customTagIds,
  selectedIds,
  searchQuery,
  activeCategory,
  onSearchChange,
  onCategoryChange,
  onToggleTag,
  onAddCustomTag,
  onDeleteCustomTag,
}: TagBrowserProps) {
  const baseFiltered = activeCategory === "custom"
    ? filterTags(tags, searchQuery, "all").filter((t) => customTagIds.has(t.id))
    : filterTags(tags, searchQuery, activeCategory);

  return (
    <section>
      <h2 className="text-[15px] font-medium mb-3">タグを選択</h2>

      <div className="relative mb-3">
        <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="タグを検索..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 text-[13px] h-9"
        />
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "default" : "ghost"}
            size="sm"
            onClick={() => onCategoryChange(cat)}
            className="h-7 text-[12px] px-2.5"
          >
            {CATEGORY_LABELS[cat]}
            {cat === "custom" && customTagIds.size > 0 && (
              <span className="ml-1 text-[10px] opacity-60">{customTagIds.size}</span>
            )}
          </Button>
        ))}
      </div>

      <div className="space-y-0.5">
        {baseFiltered.length === 0 ? (
          <p className="py-8 text-center text-[13px] text-muted-foreground">
            {activeCategory === "custom"
              ? "カスタムタグがありません"
              : "一致するタグが見つかりませんでした"}
          </p>
        ) : (
          baseFiltered.map((tag) => (
            <TagItem
              key={tag.id}
              tag={tag}
              selected={selectedIds.includes(tag.id)}
              isCustom={customTagIds.has(tag.id)}
              onToggle={onToggleTag}
              onDelete={customTagIds.has(tag.id) ? onDeleteCustomTag : undefined}
            />
          ))
        )}
      </div>

      <div className="mt-2">
        <AddTagForm onAdd={onAddCustomTag} />
      </div>
    </section>
  );
}
