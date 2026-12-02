"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GitHubIcon, InstagramIcon, LinkedInIcon, XIcon } from "@/components/ui/BrandIcons";
import { links, profile } from "@/data/portfolio";

const socials = [
  { label: "LinkedIn", href: links.linkedin, Icon: LinkedInIcon, tone: "tone-sky" },
  { label: "GitHub", href: links.github, Icon: GitHubIcon, tone: "tone-paper" },
  { label: "X", href: links.x, Icon: XIcon, tone: "tone-sun" },
  { label: "Instagram", href: links.instagram, Icon: InstagramIcon, tone: "tone-bubble" },
] as const;

export function FooterContact() {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <div className="footer-actions">
        <a href={`mailto:${profile.email}`} className="toon-btn toon-btn--ink">
          <Mail aria-hidden="true" className="h-4 w-4" strokeWidth={2.4} />
          Email me
        </a>
        <button type="button" className="toon-btn" onClick={copyEmail}>
          {copied ? (
            <Check aria-hidden="true" className="h-4 w-4" strokeWidth={2.6} />
          ) : (
            <Copy aria-hidden="true" className="h-4 w-4" strokeWidth={2.4} />
          )}
          {copied ? "Copied" : "Copy email"}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? "Email address copied" : ""}
        </span>
      </div>

      <ul className="footer-socials">
        {socials.map(({ label, href, Icon, tone }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className={`footer-social ${tone}`}
              aria-label={`${profile.name} on ${label}`}
              title={label}
            >
              <Icon className="h-5 w-5" />
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
