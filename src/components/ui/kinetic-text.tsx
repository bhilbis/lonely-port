"use client";

import React, { useMemo, useState } from "react";
import { motion } from "motion/react";

interface ShatterWord {
  text: string;
  highlight?: boolean;
}

interface KineticTextProps {
  words: ShatterWord[];
  className?: string;
}

const charOffsets = [
  { x: -10, y: -14, r: -14 },
  { x: 6, y: 12, r: 10 },
  { x: -7, y: 10, r: -8 },
  { x: 11, y: -11, r: 15 },
  { x: -5, y: -16, r: -11 },
  { x: 9, y: 14, r: 9 },
  { x: -12, y: 8, r: -16 },
  { x: 8, y: -12, r: 12 },
];

export function KineticText({ words, className = "" }: KineticTextProps) {
  const [hoveredWordIdx, setHoveredWordIdx] = useState<number | null>(null);

  const offsets = useMemo(() => charOffsets, []);

  return (
    <span className={className}>
      {words.map((word, wIdx) => {
        const isHovered = hoveredWordIdx === wIdx;
        const isOtherBlurred = hoveredWordIdx !== null && hoveredWordIdx !== wIdx;

        return (
          <span
            key={`${word.text}-${wIdx}`}
            onMouseEnter={() => setHoveredWordIdx(wIdx)}
            onMouseLeave={() => setHoveredWordIdx(null)}
            className="mr-[0.26em] inline-block cursor-default select-none align-bottom transition-all duration-300"
            style={{
              filter: isOtherBlurred ? "blur(3px)" : "blur(0px)",
              opacity: isOtherBlurred ? 0.42 : 1,
            }}
          >
            {word.text.split("").map((char, cIdx) => {
              const offset = offsets[(wIdx * 5 + cIdx) % offsets.length];
              return (
                <motion.span
                  key={`${char}-${cIdx}`}
                  initial={{ y: "105%", opacity: 0 }}
                  animate={
                    isHovered
                      ? {
                          x: offset.x,
                          y: offset.y,
                          rotate: offset.r,
                          scale: 1.06,
                          opacity: 0.9,
                          filter: "blur(1.2px)",
                        }
                      : {
                          x: 0,
                          y: "0%",
                          rotate: 0,
                          scale: 1,
                          opacity: 1,
                          filter: "blur(0px)",
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: isHovered ? 240 : 320,
                    damping: isHovered ? 16 : 24,
                    delay: isHovered ? cIdx * 0.015 : 0.05 + (wIdx * 3 + cIdx) * 0.018,
                  }}
                  className={`inline-block will-change-transform ${
                    word.highlight
                      ? "bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent"
                      : ""
                  }`}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}
