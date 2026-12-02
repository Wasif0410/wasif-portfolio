import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { SiteNav } from "@/components/layout/SiteNav";
import { StatusDock } from "@/components/layout/StatusDock";
import { SectionTakeover } from "@/components/motion/SectionTakeover";

// The grid-paper page, top nav, footer and dock shared by every page.
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="toon-sketch-page site-shell min-h-screen w-full text-foreground">
      <SiteNav />
      <main id="main" tabIndex={-1} className="site-main">
        {children}
      </main>
      <Footer />
      <StatusDock />
      {/* Comic transition into each home section; idle on pages without them. */}
      <SectionTakeover />
    </div>
  );
}
