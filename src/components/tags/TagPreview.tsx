"use client";

type TagPreviewProps = {
  content: string;
};

export default function TagPreview({ content }: TagPreviewProps) {
  return (
    <div className="mt-2 rounded-lg bg-muted/50 p-4">
      <pre className="whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-muted-foreground">
        {content}
      </pre>
    </div>
  );
}
