import { ArrowUp } from "lucide-react";
import { FooterContact } from "@/components/layout/FooterContact";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { SketchTitle } from "@/components/ui/SketchTitle";
import { profile } from "@/data/portfolio";

const closingItems = ["Let's build something", "Say hello", "AI + Software", "Based in Toronto"] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <Marquee items={closingItems} tone="tone-tomato" reverse duration={36} />

      <div className="page-container">
        <Reveal variant="pop" className="footer-closer">
          <div className="footer-panel">
            <SketchTitle as="h2" size="sm" lines={["Let's Build", "The Future"]} className="footer-title" />
            <p className="toon-copy footer-tagline">Always building — reach out anytime.</p>
            <FooterContact />
          </div>
        </Reveal>

        <div className="footer-meta">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}.
          </p>
          <p>
            System Status: <span className="footer-status">Operational</span>
          </p>
          <a href="#top" className="footer-top">
            Back to top
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.6} />
          </a>
        </div>
      </div>
    </footer>
  );
}
