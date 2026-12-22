import React from "react";

/** Numbered section label, e.g. "(03) Selected work". */
export function SectionIndex({ n, label }: { n: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
      <span className="text-brand">({n})</span>
      <span className="h-px w-6 bg-border" aria-hidden />
      {label}
    </span>
  );
}
