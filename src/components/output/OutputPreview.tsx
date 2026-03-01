"use client";

import { Copy, Download, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { copyToClipboard, downloadFile } from "@/lib/tags";

type OutputPreviewProps = {
  content: string;
  fileName: string;
};

export default function OutputPreview({ content, fileName }: OutputPreviewProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const ok = await copyToClipboard(content);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[15px] font-medium">プレビュー</h2>
        <div className="flex gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="h-7 text-[12px] px-2"
          >
            {copied ? (
              <Check className="mr-1 h-3 w-3" />
            ) : (
              <Copy className="mr-1 h-3 w-3" />
            )}
            {copied ? "Copied" : "Copy"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => downloadFile(content, fileName)}
            className="h-7 text-[12px] px-2"
          >
            <Download className="mr-1 h-3 w-3" />
            Download
          </Button>
        </div>
      </div>
      <div className="max-h-[400px] overflow-y-auto rounded-lg bg-muted/50 p-4">
        <pre className="whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-foreground">
          {content}
        </pre>
      </div>
    </section>
  );
}
