"use client";

import { useEffect, useState, type RefObject } from "react";

// Shared contract between SectionTakeover (which hides home sections until
// their comic transition has covered the screen) and the entrance animations
// inside those sections.

/** Class on <html> while the takeover system is running on the client. */
export const TAKEOVER_ON_CLASS = "takeover-on";
/** Attribute on each home `section`: "pending" (hidden) or "revealed". */
export const TAKEOVER_STATE_ATTR = "data-takeover-state";
/** Dispatched on a `section` when it is revealed. */
export const TAKEOVER_REVEAL_EVENT = "takeover:reveal";
/** The home sections the takeover system manages. */
export const TAKEOVER_SECTION_SELECTOR = "section.page-section[id]";
/**
 * Set on <html> by the nav to the target section's id while it smooth-scrolls
 * there, so sections passed on the way are shown without playing.
 */
export const TAKEOVER_JUMP_ATTR = "data-takeover-jump";

/** Dispatched on window (detail: target section id) when a jump starts. */
export const TAKEOVER_JUMP_EVENT = "takeover:jump";

/**
 * Call when a link starts moving to a home section (smooth or instant). Every
 * unplayed section before it is shown at once (it's being skipped), and until
 * the destination's takeover starts only the destination may play. The marker
 * is cleared by SectionTakeover when the destination plays, or after a
 * safety timeout.
 */
export function markTakeoverJump(id: string) {
  const root = document.documentElement;
  root.setAttribute(TAKEOVER_JUMP_ATTR, id);
  window.dispatchEvent(new CustomEvent(TAKEOVER_JUMP_EVENT, { detail: id }));
  window.setTimeout(() => {
    if (root.getAttribute(TAKEOVER_JUMP_ATTR) === id) root.removeAttribute(TAKEOVER_JUMP_ATTR);
  }, 3000);
}

function isOpen(section: Element | null) {
  return (
    !section ||
    !document.documentElement.classList.contains(TAKEOVER_ON_CLASS) ||
    section.getAttribute(TAKEOVER_STATE_ATTR) !== "pending"
  );
}

/**
 * True once the section containing `ref` has been revealed by its takeover.
 * True straight away when there is no takeover: reduced motion, pages without
 * home sections (e.g. /writing), or content outside a managed section.
 * Starts false on the server and the first client render, so they match.
 */
export function useSectionRevealed(ref: RefObject<Element | null>) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (revealed) return;
    const section = ref.current?.closest(TAKEOVER_SECTION_SELECTOR) ?? null;
    const reveal = () => setRevealed(true);

    section?.addEventListener(TAKEOVER_REVEAL_EVENT, reveal);
    // SectionTakeover switches itself on (and marks sections) in an effect that
    // can run after this one in the same commit, so decide once it has had its turn.
    const timer = window.setTimeout(() => {
      if (isOpen(section)) reveal();
    }, 0);

    return () => {
      window.clearTimeout(timer);
      section?.removeEventListener(TAKEOVER_REVEAL_EVENT, reveal);
    };
  }, [ref, revealed]);

  return revealed;
}
