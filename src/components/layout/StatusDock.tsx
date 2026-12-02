"use client";

import { Mail, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SoundToggle } from "@/components/motion/SoundToggle";
import { GitHubIcon, InstagramIcon, LinkedInIcon, XIcon } from "@/components/ui/BrandIcons";
import { ToonPill } from "@/components/ui/ToonPill";
import { links, profile } from "@/data/portfolio";

// "extra" links drop out of the dock on the narrowest phones (they are still
// in the footer) so the dock stays one row with 44px tap targets.
const dockLinks = [
  { label: "LinkedIn", href: links.linkedin, Icon: LinkedInIcon, extra: false },
  { label: "GitHub", href: links.github, Icon: GitHubIcon, extra: false },
  { label: "X", href: links.x, Icon: XIcon, extra: true },
  { label: "Instagram", href: links.instagram, Icon: InstagramIcon, extra: true },
] as const;

export function StatusDock() {
  const [scrollPercent, setScrollPercent] = useState(0);
  // The hero carries its own buttons, so the dock waits until it scrolls away.
  const [pastHero, setPastHero] = useState(false);
  const [emailOpen, setEmailOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const closeEmail = useCallback(() => {
    setEmailOpen(false);
    setCopied(false);
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const page = document.documentElement;
        const scrollable = page.scrollHeight - window.innerHeight;
        const next = scrollable > 0 ? Math.round((window.scrollY / scrollable) * 100) : 0;
        setScrollPercent(Math.min(100, Math.max(0, next)));
        setPastHero(window.scrollY > window.innerHeight * 0.6);
      });
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  useEffect(() => {
    if (!emailOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeEmail();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeEmail, emailOpen]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }, []);

  const toggleEmail = useCallback(() => {
    if (emailOpen) {
      closeEmail();
      return;
    }

    setEmailOpen(true);
  }, [closeEmail, emailOpen]);

  return (
    <>
      {emailOpen ? (
        <button
          type="button"
          aria-label="Close email popup"
          className="email-popover-backdrop"
          onClick={closeEmail}
        />
      ) : null}

      {emailOpen ? (
        <div
          ref={popoverRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="email-popover-title"
          className="email-popover"
        >
          <div className="email-popover-head">
            <p className="toon-label text-xs sm:text-sm">Get in touch</p>
            <button
              type="button"
              aria-label="Close"
              className="email-popover-close"
              onClick={closeEmail}
            >
              <X aria-hidden="true" className="h-4 w-4" strokeWidth={2.4} />
            </button>
          </div>

          <p id="email-popover-title" className="email-popover-address">
            {profile.email}
          </p>

          <div className="email-popover-actions">
            <a href={`mailto:${profile.email}`} className="email-popover-btn email-popover-btn--primary">
              Send Email
            </a>
            <button type="button" onClick={copyEmail} className="email-popover-btn">
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      ) : null}

      <nav
        aria-label="Contact and status"
        className="status-dock pointer-events-none fixed inset-x-0 z-[70] flex justify-center"
        data-visible={pastHero || emailOpen}
        inert={!(pastHero || emailOpen)}
      >
        <ToonPill variant="dock" className="pointer-events-auto">
          <div className="dock-row font-mono font-bold uppercase text-black">
            <a
              href={links.resume}
              target="_blank"
              rel="noreferrer"
              className="toon-dock-resume-btn whitespace-nowrap"
            >
              Resume
            </a>
            <span className="toon-divider dock-progress h-5" aria-hidden="true" />
            <span className="dock-progress dock-percent">{scrollPercent}%</span>
            <span className="toon-divider dock-progress h-5" aria-hidden="true" />
            <span className="dock-icons">
              {dockLinks.map(({ label, href, Icon, extra }) => (
                <a
                  key={label}
                  href={href}
                  title={label}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className={`toon-icon-btn dock-icon${extra ? " dock-icon--extra" : ""}`}
                >
                  <Icon className="h-[1.125rem] w-[1.125rem]" />
                </a>
              ))}
              <button
                type="button"
                title="Email"
                aria-label="Show email"
                aria-expanded={emailOpen}
                aria-controls="email-popover-title"
                className={`toon-icon-btn dock-icon ${emailOpen ? "is-active" : ""}`}
                onClick={toggleEmail}
              >
                <Mail aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" strokeWidth={2.2} />
              </button>
              <SoundToggle />
            </span>
          </div>
        </ToonPill>
      </nav>
    </>
  );
}
