import { LenisProvider } from "@/lib/hooks/use-lenis-scroll";
import { ScrollAtmosphere } from "@/components/ui/scroll-atmosphere";
import { NavBar } from "@/components/navigations";
import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { Capabilities } from "@/components/home/capabilities";
import { Projects } from "@/components/home/project-section/projects";
import { FAQ } from "@/components/home/faq";
import { Footer } from "@/components/home/footer";

export default function HomePage() {
  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-background text-foreground">
        <div
          aria-hidden
          className="bg-noise pointer-events-none fixed inset-0 z-30 opacity-60"
        />

        <ScrollAtmosphere />
        <NavBar />

        <main className="relative z-10">
          <Hero />
          <About />
          <Capabilities />
          <Projects />
          <FAQ />
        </main>

        <Footer />
      </div>
    </LenisProvider>
  );
}
