import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Plain device frames for the project showcase. They hold real screens
 * (screenshots or a live React demo) so the work is the thing people see.
 */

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
        "overflow-hidden rounded-[14px] border border-black/10 bg-[#f4f5f7] shadow-[0_30px_80px_-30px_rgba(10,12,18,0.45)] dark:border-white/10 dark:shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]",
        className
      )}
    >
      <div className="flex h-9 items-center gap-3 border-b border-black/[0.07] bg-[#eceef1] px-3.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex h-6 w-full max-w-[340px] items-center justify-center rounded-md bg-white/80 px-3 font-mono text-[10.5px] text-zinc-500">
          <span className="truncate">{url}</span>
        </div>
        <div className="w-[46px]" aria-hidden />
      </div>
      <div className="relative bg-white text-zinc-900">{children}</div>
    </div>
  );
}

export function PhoneFrame({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[600/1298] w-full rounded-[2.4rem] bg-[#0b0c10] p-[7px] shadow-[0_40px_80px_-30px_rgba(10,12,18,0.55)] ring-1 ring-black/20 dark:ring-white/15",
        className
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-white">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 45vw, 260px"
          className="object-cover object-top"
          priority={priority}
          draggable={false}
        />
      </div>
    </div>
  );
}
