import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Every project is shown on the same Stage, so all showcases have exactly
 * the same width and height at every screen size:
 *   phones   4 / 5
 *   tablets  16 / 11
 *   desktop  fills the pinned slide height (same for every slide)
 */
export function Stage({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "@container relative w-full overflow-hidden rounded-[10px] bg-surface",
        "aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:h-[min(calc(100svh-16.5rem),640px)]",
        className
      )}
    >
      {children}
    </div>
  );
}

/** Same-height row under every Stage: a note on the left, controls on the right. */
export function StageControls({
  note,
  caption,
  children,
}: {
  note: string;
  /** A line that follows the video; its height is kept, so nothing jumps. */
  caption?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-3 flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <div className="min-w-0 flex-1 basis-40">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
          {note}
        </p>
        {caption && (
          <p className="mt-1 min-h-[2lh] text-[13px] leading-snug sm:min-h-[1lh]">{caption}</p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-1.5" role="tablist">
        {children}
      </div>
    </div>
  );
}

export function StageTab({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors",
        active
          ? "border-foreground bg-foreground text-background"
          : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}

export function BrowserFrame({
  url,
  children,
  className,
}: {
  url: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-[10px] border border-black/10 bg-[#eceef1] shadow-[0_30px_70px_-35px_rgba(10,12,18,0.55)]",
        className
      )}
    >
      <div className="flex h-8 shrink-0 items-center gap-3 border-b border-black/[0.07] px-3 sm:h-9 sm:px-3.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex h-5 w-full max-w-[340px] items-center justify-center rounded-md bg-white/80 px-3 font-mono text-[10px] text-zinc-500 sm:h-6 sm:text-[10.5px]">
          <span className="truncate">{url}</span>
        </div>
        <div className="hidden w-[46px] sm:block" aria-hidden />
      </div>
      <div className="relative min-h-0 flex-1 bg-white text-zinc-900">{children}</div>
    </div>
  );
}

/**
 * Phone frame sized by HEIGHT: give it a height (e.g. h-[86%]) and the
 * width follows the screenshot's own ratio, so the screen is never squeezed.
 */
export function PhoneFrame({
  src,
  alt,
  className,
  sizes = "(max-width: 640px) 60vw, 280px",
  priority = false,
  loading,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  loading?: "eager" | "lazy";
}) {
  return (
    <div
      className={cn(
        "relative aspect-[600/1298] shrink-0 rounded-[clamp(1.3rem,3vh,2.6rem)] bg-[#0b0c10] p-[clamp(4px,0.8vh,8px)] shadow-[0_40px_70px_-35px_rgba(10,12,18,0.6)]",
        className
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[clamp(1rem,2.5vh,2.15rem)] bg-white">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover object-top"
          priority={priority}
          loading={priority ? undefined : loading}
          draggable={false}
        />
      </div>
    </div>
  );
}
