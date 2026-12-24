import type { ReactNode } from "react";
import { HomeShell } from "@/components/site/home-shell";

/**
 * "/" (English) and "/id" (Indonesian) share this layout, so switching
 * language swaps the words in place: the scroll position stays, and the
 * intro does not play again. The pages only carry their metadata.
 */
export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <HomeShell />
      {children}
    </>
  );
}
