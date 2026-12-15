"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/toast";
import { cn } from "@/lib/utils";

export function CopyToClipboard({ value, label, className }: { value: string; label?: string; className?: string }) {
  const toast = useToast();
  const [done, setDone] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setDone(true);
    toast(`${label ?? "Text"} copied`);
    setTimeout(() => setDone(false), 1600);
  };

  return (
    <button
      onClick={copy}
      aria-label={`Copy ${label ?? value}`}
      className={cn("inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:text-accent", className)}
    >
      {done ? <Check size={15} /> : <Copy size={15} />}
    </button>
  );
}
