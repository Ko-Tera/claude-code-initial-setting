"use client";

import { useState, useEffect } from "react";
import { ChevronRight, Zap, PanelLeftClose, PanelLeft, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Badge } from "@/components/ui/badge";
import { presetFields } from "@/data/presets";
import type { Preset } from "@/data/presets";

type SidebarProps = {
  onApplyPreset: (tagIds: string[]) => void;
  selectedIds: string[];
};

export default function Sidebar({ onApplyPreset, selectedIds }: SidebarProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [expandedField, setExpandedField] = useState<string | null>(null);
  const [expandedPreset, setExpandedPreset] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  function isPresetActive(preset: Preset) {
    return (
      preset.tagIds.length > 0 &&
      preset.tagIds.every((id) => selectedIds.includes(id))
    );
  }

  if (collapsed) {
    return (
      <aside className="hidden lg:flex w-10 shrink-0 flex-col items-center justify-between border-r border-border pt-6 pb-4">
        <button
          onClick={() => setCollapsed(false)}
          className="rounded p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <PanelLeft className="h-4 w-4" />
        </button>
        {mounted && (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        )}
      </aside>
    );
  }

  return (
    <aside className="hidden lg:flex w-[260px] shrink-0 flex-col border-r border-border overflow-y-auto">
      <div className="flex items-center justify-between px-4 pt-6 pb-3">
        <div className="flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-[13px] font-medium">プリセット</span>
        </div>
        <button
          onClick={() => setCollapsed(true)}
          className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <PanelLeftClose className="h-3.5 w-3.5" />
        </button>
      </div>

      <nav className="flex-1 px-2 pb-2 space-y-0.5 overflow-y-auto">
        {presetFields.map((field) => {
          const isExpanded = expandedField === field.name;
          return (
            <div key={field.name}>
              <button
                onClick={() =>
                  setExpandedField(isExpanded ? null : field.name)
                }
                className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left hover:bg-accent/50"
              >
                <ChevronRight
                  className={`h-3 w-3 shrink-0 text-muted-foreground transition-transform duration-150 ${
                    isExpanded ? "rotate-90" : ""
                  }`}
                />
                <span className="text-[13px] font-medium truncate">
                  {field.name}
                </span>
                <span className="ml-auto text-[10px] text-muted-foreground">
                  {field.presets.length}
                </span>
              </button>

              {isExpanded && (
                <div className="ml-3 space-y-0.5 mt-0.5">
                  {field.presets.map((preset) => {
                    const active = isPresetActive(preset);
                    const isDetailOpen = expandedPreset === preset.id;
                    return (
                      <div key={preset.id}>
                        <div
                          className={`group flex items-center gap-1.5 rounded-lg px-2 py-1.5 cursor-pointer hover:bg-accent/50 ${
                            active ? "bg-accent/50" : ""
                          }`}
                        >
                          <button
                            onClick={() =>
                              setExpandedPreset(
                                isDetailOpen ? null : preset.id
                              )
                            }
                            className="shrink-0 p-0.5"
                          >
                            <ChevronRight
                              className={`h-2.5 w-2.5 text-muted-foreground transition-transform duration-150 ${
                                isDetailOpen ? "rotate-90" : ""
                              }`}
                            />
                          </button>
                          <button
                            onClick={() => onApplyPreset(preset.tagIds)}
                            className="flex-1 text-left min-w-0"
                          >
                            <span className="text-[12px] truncate block">
                              {preset.name}
                            </span>
                          </button>
                          {active && (
                            <Badge
                              variant="secondary"
                              className="text-[9px] px-1 py-0 shrink-0"
                            >
                              適用中
                            </Badge>
                          )}
                          <span className="text-[10px] text-muted-foreground shrink-0">
                            {preset.tagIds.length}
                          </span>
                        </div>

                        {isDetailOpen && (
                          <div className="ml-5 mr-1 mt-1 mb-2 rounded-lg bg-muted/30 p-3">
                            <p className="text-[11px] leading-relaxed text-muted-foreground">
                              {preset.description}
                            </p>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {preset.tagIds.map((id) => (
                                <Badge
                                  key={id}
                                  variant="outline"
                                  className="text-[9px] px-1.5 py-0"
                                >
                                  {id}
                                </Badge>
                              ))}
                            </div>
                            <button
                              onClick={() => onApplyPreset(preset.tagIds)}
                              className="mt-2 w-full rounded-md bg-primary px-2 py-1 text-[11px] font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                            >
                              このプリセットを適用
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {mounted && (
        <div className="shrink-0 border-t border-border px-3 py-3">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-muted-foreground hover:bg-accent/50 hover:text-foreground"
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
            <span className="text-[12px]">
              {theme === "dark" ? "ライトモード" : "ダークモード"}
            </span>
          </button>
        </div>
      )}
    </aside>
  );
}
