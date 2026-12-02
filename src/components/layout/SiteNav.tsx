"use client";

import { ArrowUpRight } from "lucide-react";
import { m, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { markTakeoverJump } from "@/components/motion/useSectionRevealed";
import { navSections } from "@/data/portfolio";

// Sections whose nav link always opens their own page (Writing).
const sectionPages: Record<string, string> = { writing: "/writing" };
// Pages that belong to a section, so the nav marks that section as current
// there (and on anything under it, e.g. /writing/some-post).
const sectionRoutes: Record<string, string> = { writing: "/writing", works: "/projects" };

const MOBILE_NAV_QUERY = "(max-width: 767px)";

function isMobileNav() {
  return window.matchMedia(MOBILE_NAV_QUERY).matches;
}

function resolveActiveSection(sections: HTMLElement[], sectionIds: string[], navHeight: number) {
  const atBottom =
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40;

  if (atBottom && sections.length > 0) {
    return sections[sections.length - 1].id;
  }

  if (window.scrollY < 64) {
    return sectionIds[0];
  }

  // Generous enough that a section landed on by an anchor jump (which leaves
  // its top a little below the nav) already counts as current.
  const activationLine = navHeight + 64;
  let currentId: string = sectionIds[0];

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= activationLine) {
      currentId = section.id;
    }
  }

  return currentId;
}

export function SiteNav() {
  const [activeId, setActiveId] = useState<string>("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const navListRef = useRef<HTMLUListElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const pendingSectionRef = useRef<string | null>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 34, restDelta: 0.001 });

  // On the home page the nav scroll-spies its sections; on any other page it
  // links back to them and marks the page's own section as active.
  const pathname = usePathname();
  const isHome = pathname === "/";
  // A section's page and anything under it (e.g. /writing and /writing/some-post).
  const pageSectionId = Object.keys(sectionRoutes).find(
    (id) => pathname === sectionRoutes[id] || pathname.startsWith(`${sectionRoutes[id]}/`),
  );
  const currentId = isHome ? activeId : (pageSectionId ?? "");

  // Sections with a page of their own (Writing) always open that page;
  // the rest scroll on the home page or link back to it.
  const hrefFor = (id: string) => {
    if (sectionPages[id]) return sectionPages[id];
    if (isHome) return `#${id}`;
    // Already on this section's own page (e.g. Projects on /projects): stay there.
    if (id === pageSectionId) return sectionRoutes[id];
    return `/#${id}`;
  };

  const visibleSections = navSections.slice(1);
  const isAtIntro = isHome && currentId === "top";
  const activeSection = visibleSections.find(({ id }) => id === currentId);

  const getNavHeight = useCallback(() => navRef.current?.getBoundingClientRect().height ?? 44, []);

  const scrollToSection = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;

      pendingSectionRef.current = id;
      setActiveId(id);
      setMenuOpen(false);

      // Land on the heading, just below the nav.
      const anchor = target.querySelector<HTMLElement>(".section-heading-row") ?? target;
      const navHeight = getNavHeight();
      const gap = anchor === target ? 0 : 12;
      const targetTop = window.scrollY + anchor.getBoundingClientRect().top - navHeight - gap;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const top = Math.max(0, Math.min(targetTop, maxScroll));

      // Only the destination's comic takeover should play on the way there.
      markTakeoverJump(id);

      window.scrollTo({ top, behavior: "smooth" });
      window.history.replaceState(null, "", `#${id}`);

      let cleared = false;
      const clearPending = () => {
        if (cleared) return;
        cleared = true;
        pendingSectionRef.current = null;
      };

      if ("onscrollend" in window) {
        window.addEventListener("scrollend", clearPending, { once: true });
      }
      // Fallback for browsers without scrollend, and in case it never fires.
      window.setTimeout(clearPending, 1500);
    },
    [getNavHeight],
  );

  const handleNavClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      setMenuOpen(false);
      // Page links (Writing), and every link off the home page, navigate normally.
      if (sectionPages[id] || !isHome) return;
      event.preventDefault();
      scrollToSection(id);
    },
    [isHome, scrollToSection],
  );

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = navSections.map(({ id }) => id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const updateActiveSection = () => {
      if (pendingSectionRef.current) {
        setActiveId(pendingSectionRef.current);
        return;
      }

      const navHeight = isMobileNav() ? getNavHeight() : 48;
      setActiveId(resolveActiveSection(sections, sectionIds, navHeight));
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [getNavHeight, isHome]);

  useEffect(() => {
    const navList = navListRef.current;
    if (!navList || isMobileNav()) return;

    const activeLink = navList.querySelector<HTMLElement>(`.toon-nav-link.is-active`);

    if (activeLink) {
      activeLink.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
      return;
    }

    navList.scrollLeft = 0;
  }, [activeId]);

  useEffect(() => {
    if (isMobileNav()) return;
    navListRef.current?.scrollTo({ left: 0 });
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeMenu = () => setMenuOpen(false);
    window.addEventListener("scroll", closeMenu, { passive: true });
    return () => window.removeEventListener("scroll", closeMenu);
  }, [menuOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (mediaQuery.matches) setMenuOpen(false);
    };

    closeOnDesktop();
    mediaQuery.addEventListener("change", closeOnDesktop);
    return () => mediaQuery.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header ref={navRef} className={`site-nav ${menuOpen ? "site-nav--menu-open" : ""}`}>
      <div className="page-container">
        <nav aria-label="Primary" className="toon-nav-bar">
          <div className="toon-nav-mobile">
            <button
              type="button"
              className="toon-nav-mobile-trigger"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="toon-nav-mobile-label">
                {isAtIntro || !activeSection ? (
                  <span className="toon-nav-label toon-nav-label--intro">Scroll down</span>
                ) : (
                  <>
                    <span className="toon-nav-number">{activeSection.number}</span>
                    <span className="toon-nav-sep" aria-hidden="true">
                      /
                    </span>
                    <span className="toon-nav-label">{activeSection.label}</span>
                  </>
                )}
              </span>
              <span className="toon-nav-mobile-action">{menuOpen ? "Close" : "Sections"}</span>
            </button>

            {menuOpen ? (
              <div id="mobile-nav-menu" className="toon-nav-mobile-panel" role="menu">
                {visibleSections.map(({ id, label, number }) => {
                  const isActive = currentId === id;

                  return (
                    <Link
                      key={id}
                      href={hrefFor(id)}
                      role="menuitem"
                      aria-current={isActive ? "page" : undefined}
                      className={`toon-nav-mobile-link ${isActive ? "is-active" : ""}${sectionPages[id] ? " toon-nav-link--page" : ""}`}
                      onClick={(event) => handleNavClick(event, id)}
                    >
                      <span className="toon-nav-number">{number}</span>
                      <span className="toon-nav-sep" aria-hidden="true">
                        /
                      </span>
                      <span className="toon-nav-label">{label}</span>
                      {sectionPages[id] ? (
                        <ArrowUpRight aria-hidden="true" className="toon-nav-page-icon" strokeWidth={2.6} />
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>

          <ul ref={navListRef} className="toon-nav-list">
            {visibleSections.map(({ id, label, number }) => {
              const isActive = currentId === id;

              return (
                <li key={id}>
                  <Link
                    href={hrefFor(id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`toon-nav-link ${isActive ? "is-active" : ""}${sectionPages[id] ? " toon-nav-link--page" : ""}`}
                    onClick={(event) => handleNavClick(event, id)}
                  >
                    {isActive ? (
                      <m.span
                        layoutId="nav-active-pill"
                        className="toon-nav-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="toon-nav-number">{number}</span>
                    <span className="toon-nav-sep" aria-hidden="true">
                      /
                    </span>
                    <span className="toon-nav-label">{label}</span>
                    {sectionPages[id] ? (
                      <ArrowUpRight aria-hidden="true" className="toon-nav-page-icon" strokeWidth={2.6} />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <m.div className="site-nav-progress" style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  );
}
