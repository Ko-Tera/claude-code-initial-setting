import { Terminal } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center py-6">
      <div className="flex items-center gap-2">
        <Terminal className="h-4 w-4 text-muted-foreground" />
        <h1 className="text-[15px] font-medium">Claude Code 初期設定</h1>
      </div>
    </header>
  );
}
