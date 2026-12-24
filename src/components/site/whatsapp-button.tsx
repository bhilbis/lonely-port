import React from "react";
import { MessageCircle } from "lucide-react";
import { whatsapp } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Pill link that opens a WhatsApp chat with a ready-made first message. */
export function WhatsAppButton({
  message,
  children,
  className,
}: {
  message: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={whatsapp.link(message)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 text-[15px] font-medium tracking-tight transition-opacity hover:opacity-90",
        className
      )}
    >
      <MessageCircle className="h-[1.2em] w-[1.2em] shrink-0" aria-hidden />
      {children}
    </a>
  );
}
