"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { Stage, StageControls } from "./frames";

/**
 * Video slot for aoivest, the first project.
 *  - phones: the 9:16 cut, shown as a card
 *  - tablet/desktop: the 16:9 cut, edge to edge on its own paper colour
 *
 * To change the video, replace the files in public/projects/aoivest or pass
 * other paths through `video`. With `video={null}` the Stage shows an empty
 * slot instead, so the layout holds while a new recording is being made.
 */

export interface ShowcaseVideo {
  /** 16:9 file and poster */
  wide: string;
  widePoster: string;
  /** 9:16 file and poster */
  tall: string;
  tallPoster: string;
  /** What the video shows, for people who cannot see it. */
  alt: string;
}

const productTour: ShowcaseVideo = {
  wide: "/projects/aoivest/demo-wide.mp4",
  widePoster: "/projects/aoivest/poster-wide.webp",
  tall: "/projects/aoivest/demo-tall.mp4",
  tallPoster: "/projects/aoivest/poster-tall.webp",
  alt: "aoivest tour: a typed message becomes a draft transaction, saving it updates the balance, then category budgets and a GPA calculated from credits.",
};

const copy = {
  en: {
    note: "Product tour · Sample data",
    play: "Play video",
    pause: "Pause video",
    empty: "Video coming soon",
  },
  id: {
    note: "Tur produk · Data contoh",
    play: "Putar video",
    pause: "Jeda video",
    empty: "Video menyusul",
  },
};

export function AoivestShowcase({
  video = productTour,
  lang = "en",
}: {
  video?: ShowcaseVideo | null;
  lang?: keyof typeof copy;
}) {
  const t = copy[lang];
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  // null until the visitor presses the button; then their choice wins.
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduceMotion;

  return (
    <div ref={rootRef} className="w-full">
      <Stage className="sm:bg-[#f4f5f1]">
        {video ? (
          <>
            <Clip
              src={video.wide}
              poster={video.widePoster}
              alt={video.alt}
              active={inView && playing}
              className="absolute inset-0 hidden sm:block"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <Clip
              src={video.tall}
              poster={video.tallPoster}
              alt={video.alt}
              active={inView && playing}
              className="absolute left-1/2 top-1/2 aspect-[9/16] h-[92%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[10px] shadow-[0_30px_60px_-35px_rgba(10,12,18,0.6)] sm:hidden"
              sizes="60vw"
            />
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-center font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground sm:text-zinc-500">
            {t.empty}
          </div>
        )}
      </Stage>

      <StageControls note={t.note}>
        {video && (
          <button
            type="button"
            onClick={() => setChoice(!playing)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
          >
            {playing ? (
              <Pause className="h-3 w-3" aria-hidden />
            ) : (
              <Play className="h-3 w-3" aria-hidden />
            )}
            {playing ? t.pause : t.play}
          </button>
        )}
      </StageControls>
    </div>
  );
}

/**
 * Nothing but the poster is downloaded until the clip is on screen, and a
 * clip hidden by CSS never loads because it is never on screen.
 */
function Clip({
  src,
  poster,
  alt,
  active,
  className,
  sizes,
}: {
  src: string;
  poster: string;
  alt: string;
  active: boolean;
  className?: string;
  sizes: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const visible = useInView(boxRef);
  const shouldPlay = active && visible;
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    // A browser that blocks autoplay simply keeps showing the poster.
    if (shouldPlay) v.play().catch(() => {});
    else v.pause();
  }, [shouldPlay]);

  return (
    <div ref={boxRef} className={className}>
      <Image
        src={poster}
        alt={alt}
        fill
        sizes={sizes}
        className="object-contain"
      />
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        onPlaying={() => setStarted(true)}
        className={cn(
          "absolute inset-0 h-full w-full object-contain transition-opacity duration-300",
          started ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  );
}
