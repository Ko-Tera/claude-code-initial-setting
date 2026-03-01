"use client";

import { Copy, Check, TerminalSquare } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { copyToClipboard } from "@/lib/tags";

type TerminalCommandProps = {
  command: string;
};

export default function TerminalCommand({ command }: TerminalCommandProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const ok = await copyToClipboard(command);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="rounded-lg bg-muted/50 p-3">
      <div className="flex items-center gap-2 mb-2">
        <TerminalSquare className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="text-[12px] text-muted-foreground">ターミナルコマンド</span>
      </div>
      <div className="flex items-center gap-2">
        <code className="flex-1 font-mono text-[12px] text-foreground">
          $ {command}
        </code>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-7 shrink-0 px-2"
        >
          {copied ? (
            <Check className="h-3 w-3" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
        </Button>
      </div>
    </div>
  );
}
