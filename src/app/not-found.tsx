import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col justify-between bg-background px-5 py-6 text-foreground sm:px-8">
      <div aria-hidden className="bg-noise pointer-events-none fixed inset-0 z-30 opacity-40" />
      <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        <Link href="/" className="text-foreground">
          AoiXsy®
        </Link>
        <span>Error 404</span>
      </div>

      <div>
        <p className="font-display text-[clamp(7rem,34vw,30rem)] font-semibold leading-[0.8] tracking-[-0.06em]">
          4<span className="font-serif font-normal italic">0</span>4
        </p>
        <div className="mt-8 flex flex-col gap-6 border-t border-border pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-lg leading-snug">
            This page does not exist, or it moved.{" "}
            <span className="text-muted-foreground">
              Halaman ini tidak ada atau sudah dipindah.
            </span>
          </p>
          <Link
            href="/"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-background transition-colors hover:bg-brand hover:text-brand-foreground"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
