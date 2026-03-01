"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

type GenerateButtonProps = {
  disabled: boolean;
  validationError: string | null;
  onGenerate: () => void;
};

export default function GenerateButton({
  disabled,
  validationError,
  onGenerate,
}: GenerateButtonProps) {
  return (
    <div>
      <Button
        onClick={onGenerate}
        disabled={disabled}
        className="w-full h-10 text-[13px]"
      >
        <Sparkles className="mr-2 h-4 w-4" />
        Generate
      </Button>
      {validationError && (
        <p className="mt-2 text-[12px] text-destructive">{validationError}</p>
      )}
    </div>
  );
}
