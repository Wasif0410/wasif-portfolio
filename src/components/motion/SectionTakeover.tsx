"use client";

import { m, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import type { Tone } from "@/data/portfolio";
import { playComicSfx } from "@/lib/comic-sfx";
import {
  TAKEOVER_JUMP_ATTR,
  TAKEOVER_JUMP_EVENT,
  TAKEOVER_ON_CLASS,
  TAKEOVER_REVEAL_EVENT,
  TAKEOVER_SECTION_SELECTOR,
  TAKEOVER_STATE_ATTR,
} from "@/components/motion/useSectionRevealed";

// Jagged starburst outlines, pre-computed (seeded, alternating outer and inner
// radii). They share a 240 x 160 box centred on (130, 78).
const BURST_SHAPES = [
  "M219.7 91.8L198.6 99.1L197.6 113.6L177.0 115.4L169.6 130.9L145.9 124.3L127.4 138.0L115.7 123.6L92.9 131.1L87.1 117.2L60.6 117.2L65.9 101.1L37.3 88.5L57.2 75.5L43.9 64.0L60.9 58.7L64.3 39.0L83.9 39.5L88.9 25.0L110.8 30.6L126.0 17.0L143.7 31.5L163.1 26.0L173.1 39.2L200.1 42.6L197.4 56.3L219.1 61.8L203.1 72.6Z",
  "M222.5 77.1L202.1 84.9L214.3 100.7L192.2 106.0L197.3 119.6L173.5 114.7L157.8 136.3L139.4 126.3L131.4 136.6L116.8 126.8L93.6 134.3L92.2 117.7L63.7 115.2L66.6 101.6L40.5 99.4L54.8 85.7L37.7 72.9L57.9 64.3L47.5 55.7L66.0 51.3L69.6 31.3L94.6 36.9L103.2 23.6L119.4 29.6L129.7 18.0L145.3 30.2L163.3 22.6L169.4 36.5L194.3 38.1L187.7 51.2L215.6 55.2L202.1 66.2Z",
  "M212.2 95.7L191.1 102.9L194.7 116.6L169.9 118.8L162.0 133.8L137.9 124.4L114.4 138.7L98.9 123.2L80.1 128.0L77.9 109.8L52.0 104.2L59.4 89.5L40.7 75.4L59.1 64.9L46.1 48.2L74.4 47.3L81.0 31.1L104.8 31.5L115.3 21.6L134.3 29.6L161.9 20.5L166.6 37.7L196.7 42.3L198.5 55.6L215.6 68.2L202.8 79.1Z",
  "M216.6 98.9L194.8 103.6L198.0 121.0L171.0 115.7L162.4 135.3L142.8 124.4L121.0 136.0L111.1 123.2L85.8 131.7L85.5 115.0L61.5 114.2L67.1 100.6L44.0 93.6L54.6 84.1L43.8 72.0L59.7 63.5L50.9 45.6L74.0 45.6L78.9 28.8L99.9 35.6L117.2 19.4L132.2 28.9L154.4 23.0L160.1 35.5L182.0 29.8L181.7 43.6L207.9 48.6L201.9 63.2L224.1 73.4L202.0 81.7Z",
  "M216.8 81.3L199.1 89.9L210.3 99.8L191.9 104.4L193.6 121.5L169.9 119.2L167.4 135.0L146.3 123.2L132.8 134.3L120.0 125.3L97.7 135.1L92.9 118.1L72.3 123.1L77.3 109.1L53.3 106.0L59.6 95.9L37.5 89.1L58.3 77.6L37.8 62.2L64.7 59.0L54.1 48.1L77.4 46.8L79.1 28.8L101.0 33.0L101.9 19.0L122.3 29.2L143.9 20.9L154.7 31.8L173.3 26.2L173.8 38.9L198.4 35.4L192.6 50.0L212.1 56.8L203.2 67.6Z",
  "M213.5 102.8L188.9 105.7L185.0 125.1L162.9 121.6L155.6 135.2L137.0 126.7L113.3 134.1L102.1 123.0L79.1 125.4L76.0 111.1L52.3 103.7L59.4 90.5L35.6 81.9L55.4 69.7L47.1 57.0L66.8 51.3L77.3 32.2L97.5 35.7L113.0 17.0L134.0 29.1L144.9 16.9L158.5 33.2L187.5 35.5L185.6 48.3L211.9 51.8L203.5 66.6L222.7 74.9L203.6 87.3Z",
] as const;

// Each shape's true centre (middle of its bounding box), as fractions of the
// 240 x 160 box. The shapes are irregular, so a shared centre left some of them
// visibly off-centre; the burst, its spin point and the word all use this.
const SHAPE_CENTERS = BURST_SHAPES.map((d) => {
  const numbers = (d.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
  const xs = numbers.filter((_, index) => index % 2 === 0);
  const ys = numbers.filter((_, index) => index % 2 === 1);
  return {
    x: (Math.min(...xs) + Math.max(...xs)) / 2 / 240,
    y: (Math.min(...ys) + Math.max(...ys)) / 2 / 160,
  };
});

// Manga "focus lines": thin wedges aimed at the burst, in a 1600 x 800 box
// centred on it. The screen crops whatever falls outside.
const SPEED_LINES =
  "M195 -6L1097 -77L1100 -24ZM231 28L1086 176L1080 209ZM200 44L1053 318L1041 355ZM187 69L975 510L963 531ZM186 97L881 658L866 679ZM154 103L800 754L774 781ZM165 149L675 869L652 886ZM87 128L475 992L453 1002ZM73 138L392 1028L356 1041ZM26 133L170 1087L120 1093ZM-1 166L16 1100L-27 1100ZM-49 163L-195 1083L-245 1072ZM-65 125L-360 1039L-384 1031ZM-100 139L-477 991L-495 982ZM-142 145L-598 923L-625 905ZM-162 112L-754 801L-791 765ZM-204 97L-893 642L-911 617ZM-179 64L-968 523L-979 502ZM-209 40L-1055 311L-1062 287ZM-217 22L-1087 169L-1090 148ZM-269 -3L-1100 -0L-1099 -38ZM-242 -31L-1085 -180L-1076 -230ZM-226 -44L-1063 -282L-1052 -322ZM-238 -91L-973 -514L-949 -556ZM-219 -111L-900 -633L-868 -675ZM-183 -126L-781 -775L-767 -788ZM-128 -121L-663 -878L-627 -904ZM-115 -156L-518 -970L-471 -994ZM-79 -170L-350 -1043L-318 -1053ZM-36 -171L-176 -1086L-139 -1091ZM-4 -144L-29 -1100L-10 -1100ZM30 -184L99 -1096L147 -1090ZM61 -124L333 -1048L372 -1035ZM116 -152L484 -988L532 -963ZM157 -154L611 -915L645 -891ZM177 -114L783 -772L816 -738ZM217 -116L856 -691L879 -662ZM182 -63L976 -508L990 -478ZM245 -59L1028 -391L1044 -345ZM244 -23L1086 -174L1093 -121Z";

/*
  One takeover, 1000ms in total (fractions of DURATION below):
    0-220ms    the panel (section colour + halftone) wipes across the screen,
               its zig-zag edge leading; focus lines start converging at 120ms
    220-420ms  the burst slams in (0.2x -> 1.18x -> 1x with a rotation snap);
               sound hits at 240ms; the hidden section is revealed at 260ms
    260-610ms  the word's letters punch in one by one, up to 40ms apart
               (longer section names go faster, so all finish by 610ms)
    610-700ms  hold on the finished panel
    700-900ms  burst and lines blast outward and fade
    720-1000ms the panel keeps wiping off to the right, revealing the section
*/
const DURATION = 1;
const LETTER_START = 0.26;
const LETTER_STAGGER = 0.04;
const LETTER_LENGTH = 0.15;
// Long words squeeze their stagger so every word finishes punching in within
// the same window a 6-letter word takes (0.26 -> 0.46 for the last letter).
const LETTER_WINDOW = 0.2;
// Every section's word is the same size (WORD_SCALE x the base burst width, see
// --tk-word-scale in burst.css). A word may fill at most WORD_MAX_WIDTH of its
// star, so longer names get a bigger star instead of smaller letters. Only when
// that star would not fit the screen (STAR_MAX_VW / STAR_MAX_VH) does the word
// shrink, e.g. "EXPERIENCE!" on a phone.
const WORD_SCALE = 0.13;
const WORD_MAX_WIDTH = 0.66;
const STAR_MAX_VW = 0.94;
const STAR_MAX_VH = 0.74;
const SFX_DELAY = 0.24;
// The panel fully covers the screen at 220ms; the section is unhidden just
// after, so the wipe-out uncovers fresh content.
const REVEAL_MS = 260;
// A section's takeover fires when its top crosses this line (fraction of the
// viewport height from the top) and it is still there DWELL_MS later, which
// skips sections that only flash past during a fling. Two thirds of the way up
// the screen, so the end of the section above is fully seen before the effect.
const TRIGGER_LINE = 0.66;
const DWELL_MS = 70;
// Safety net: a hidden section on screen this long with no takeover running
// for it is revealed anyway.
const FALLBACK_MS = 1200;
// A section reaching the screen while another takeover covers it, or within
// SETTLE_MS after, waits its turn and plays once that one is done.
const SETTLE_MS = 120;

const TONES: readonly Tone[] = ["sun", "tomato", "sky", "mint", "bubble"];
const asTone = (value: string | undefined, fallback: Tone): Tone =>
  TONES.includes(value as Tone) ? (value as Tone) : fallback;

type Takeover = {
  key: number;
  /** Shown in the burst: the section's name, e.g. "ABOUT!". */
  word: string;
  /** Picks the sound effect, e.g. "POW!" (kept separate so names don't change the sound). */
  sfx: string;
  burstTone: Tone;
  panelTone: Tone;
  shape: number;
  tilt: number;
  inverted: boolean;
};

// Each section's takeover plays once per page load. This module-level set
// survives client-side navigation (a trip to /writing and back doesn't replay
// them) but is cleared by a full reload, which shows the effects again.
const seenThisVisit = new Set<string>();

function loadSeen(): Set<string> {
  return new Set(seenThisVisit);
}

function markSeen(id: string) {
  seenThisVisit.add(id);
}

// Reads the burst settings SectionHeading writes onto each home section.
function readTakeover(section: HTMLElement, key: number): Takeover | null {
  const source = section.querySelector<HTMLElement>("[data-takeover-word]");
  const data = source?.dataset;
  if (!data?.takeoverWord) return null;
  return {
    key,
    word: data.takeoverWord,
    sfx: data.takeoverSfx || data.takeoverWord,
    burstTone: asTone(data.takeoverBurst, "tomato"),
    panelTone: asTone(data.takeoverPanel, "sun"),
    shape: Number(data.takeoverShape) || 0,
    tilt: Number(data.takeoverTilt) || -6,
    inverted: data.takeoverInverted === "true",
  };
}

// Full-screen comic transition that plays the first time a visitor arrives in
// each home section during a visit (a reload starts fresh). Renders nothing until then (and never under reduced motion),
// never takes pointer events, and sits below the nav and the status dock.
export function SectionTakeover() {
  const reduceMotion = useReducedMotion();
  const [takeover, setTakeover] = useState<Takeover | null>(null);
  const finishRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (reduceMotion) return;

    const sections = Array.from(document.querySelectorAll<HTMLElement>(TAKEOVER_SECTION_SELECTOR)).filter(
      (section) => section.querySelector("[data-takeover-word]"),
    );
    if (sections.length === 0) return; // e.g. /writing

    // Seen them all before: leave every section visible and stay switched off.
    const seen = loadSeen();
    if (sections.every((section) => seen.has(section.id))) return;

    const root = document.documentElement;
    const byId = new Map(sections.map((section) => [section.id, section]));
    const played = new Set<string>(); // played, or revealed without playing
    const onScreen = new Set<string>(); // top has crossed the trigger line
    const dwellTimers = new Map<string, number>();
    const fallbackTimers = new Map<string, number>();
    let activeId: string | null = null;
    let settleUntil = 0; // a beat after a takeover ends
    // After a takeover the next one waits for the visitor to scroll again, so
    // effects never chain into each other without the reader moving on.
    let awaitingScroll = false;
    let revealTimer = 0;
    let key = 0;

    const clearTimer = (timers: Map<string, number>, id: string) => {
      window.clearTimeout(timers.get(id));
      timers.delete(id);
    };

    // Unhide a section (idempotent). It never plays after this.
    const reveal = (id: string) => {
      const section = byId.get(id);
      if (!section) return;
      played.add(id);
      clearTimer(dwellTimers, id);
      clearTimer(fallbackTimers, id);
      if (section.getAttribute(TAKEOVER_STATE_ATTR) !== "revealed") {
        section.setAttribute(TAKEOVER_STATE_ATTR, "revealed");
        section.dispatchEvent(new CustomEvent(TAKEOVER_REVEAL_EVENT));
      }
    };

    // While a takeover plays the page is frozen where it is (nothing moves the
    // visitor), so they can't scroll off the section they're arriving in.
    // Wheel, touch and scroll keys are blocked; anything that still moves the
    // page (an in-flight touch fling, dragging the scrollbar) is put back.
    const SCROLL_KEYS = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]);
    let lockedY: number | null = null;
    const blockScroll = (event: Event) => event.preventDefault();
    const blockScrollKeys = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (SCROLL_KEYS.has(event.key)) event.preventDefault();
    };
    const holdPosition = () => {
      if (lockedY !== null && Math.abs(window.scrollY - lockedY) > 1) {
        window.scrollTo({ top: lockedY, behavior: "instant" });
      }
    };
    const lockScroll = () => {
      if (lockedY !== null) return;
      lockedY = window.scrollY;
      // Same position, but stops any momentum scroll already under way.
      window.scrollTo({ top: lockedY, behavior: "instant" });
      window.addEventListener("wheel", blockScroll, { passive: false });
      window.addEventListener("touchmove", blockScroll, { passive: false });
      window.addEventListener("keydown", blockScrollKeys);
      window.addEventListener("scroll", holdPosition, { passive: true });
    };
    const unlockScroll = () => {
      if (lockedY === null) return;
      lockedY = null;
      window.removeEventListener("wheel", blockScroll);
      window.removeEventListener("touchmove", blockScroll);
      window.removeEventListener("keydown", blockScrollKeys);
      window.removeEventListener("scroll", holdPosition);
    };

    // While the panel fully covers the screen, move (instantly, unseen) so the
    // section's top sits right under the nav: the wipe-out then uncovers the
    // start of the section the visitor is arriving in.
    const moveToSection = (section: HTMLElement) => {
      const navHeight = document.querySelector(".site-nav")?.getBoundingClientRect().height ?? 48;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const top = Math.max(0, Math.min(window.scrollY + section.getBoundingClientRect().top - navHeight, maxScroll));
      if (lockedY !== null) lockedY = top;
      window.scrollTo({ top, behavior: "instant" });
    };

    const start = (id: string, { lock = true } = {}) => {
      const section = byId.get(id);
      const next = section ? readTakeover(section, (key += 1)) : null;
      if (!section || !next) {
        reveal(id);
        return;
      }
      played.add(id);
      markSeen(id);
      clearTimer(dwellTimers, id);
      clearTimer(fallbackTimers, id);
      activeId = id;
      if (lock) lockScroll();
      setTakeover(next);
      playComicSfx(next.sfx, SFX_DELAY);
      // The panel fully covers the screen here, so the wipe-out uncovers
      // fresh content. Arrivals by scrolling are moved to the section's start;
      // link jumps and page loads already land where they should.
      revealTimer = window.setTimeout(() => {
        if (lock) moveToSection(section);
        reveal(id);
      }, REVEAL_MS);
    };

    // Retry a section that reached the screen while another takeover was
    // playing (or settling), so it still gets its own effect afterwards.
    const retryLater = (id: string) => {
      clearTimer(dwellTimers, id);
      const wait = activeId ? 150 : Math.max(16, settleUntil - performance.now());
      dwellTimers.set(
        id,
        window.setTimeout(() => {
          dwellTimers.delete(id);
          if (onScreen.has(id)) request(id);
        }, wait),
      );
    };

    const request = (id: string) => {
      if (played.has(id)) return;
      // Mid nav-jump, only the destination plays; sections passed on the way
      // are simply shown.
      const jumpTarget = root.getAttribute(TAKEOVER_JUMP_ATTR);
      if (document.hidden || (jumpTarget && jumpTarget !== id)) {
        reveal(id);
        return;
      }
      // The destination has arrived: the jump is over.
      const arrivedByJump = jumpTarget === id;
      if (arrivedByJump) root.removeAttribute(TAKEOVER_JUMP_ATTR);
      // Arriving while another takeover covers the screen (or just after):
      // wait for it to finish, then play this one if it's still on screen.
      if (activeId || performance.now() < settleUntil) {
        retryLater(id);
        return;
      }
      // Just landed from another takeover: wait for the next scroll.
      if (awaitingScroll && !arrivedByJump) return;
      // Its start is more than a screen above (a long fling, or it waited out
      // another takeover deep inside it): moving back there would be a big
      // jump, so just show it. Anything closer plays and lands on its start.
      const section = byId.get(id);
      if (!arrivedByJump && section && section.getBoundingClientRect().top < -window.innerHeight) {
        reveal(id);
        return;
      }
      // A link's smooth scroll may still be gliding to the section; freezing
      // it would stop short, and it lands on the section anyway.
      start(id, { lock: !arrivedByJump });
    };

    finishRef.current = () => {
      unlockScroll();
      activeId = null;
      settleUntil = performance.now() + SETTLE_MS;
      awaitingScroll = true;
      setTakeover(null);
    };

    // The first scroll after a takeover frees the next one: anything already
    // waiting on screen gets its turn.
    const onUserScroll = () => {
      if (!awaitingScroll || activeId || performance.now() < settleUntil) return;
      awaitingScroll = false;
      onScreen.forEach((id) => {
        if (!played.has(id)) request(id);
      });
    };
    window.addEventListener("scroll", onUserScroll, { passive: true });

    // Mark every section before switching the hiding CSS on. Anything already
    // on screen (or scrolled past) when the script runs stays visible; the
    // section filling the middle of the screen (a reload mid-page, /#works)
    // still plays its takeover, over content that was never hidden.
    const viewportHeight = window.innerHeight;
    let arrivalId: string | null = null;
    for (const section of sections) {
      if (seen.has(section.id)) {
        // Already played for this visitor: shown as is, never again.
        section.setAttribute(TAKEOVER_STATE_ATTR, "revealed");
        section.dispatchEvent(new CustomEvent(TAKEOVER_REVEAL_EVENT));
        played.add(section.id);
        continue;
      }
      const rect = section.getBoundingClientRect();
      if (rect.top < viewportHeight * TRIGGER_LINE) {
        section.setAttribute(TAKEOVER_STATE_ATTR, "revealed");
        section.dispatchEvent(new CustomEvent(TAKEOVER_REVEAL_EVENT));
        played.add(section.id);
        if (rect.top <= viewportHeight / 2 && rect.bottom > viewportHeight / 2) arrivalId = section.id;
      } else {
        section.setAttribute(TAKEOVER_STATE_ATTR, "pending");
      }
    }
    root.classList.add(TAKEOVER_ON_CLASS);
    // No freeze here: the browser may still be restoring the scroll position.
    if (arrivalId && !document.hidden) start(arrivalId, { lock: false });

    // Intersecting = the section's top has crossed the trigger line and its
    // bottom hasn't left the top of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).id;

          if (entry.isIntersecting) {
            onScreen.add(id);
            if (played.has(id)) continue;
            clearTimer(dwellTimers, id);
            dwellTimers.set(
              id,
              window.setTimeout(() => {
                dwellTimers.delete(id);
                if (onScreen.has(id)) request(id);
              }, DWELL_MS),
            );
            if (!fallbackTimers.has(id)) {
              const armFallback = () =>
                fallbackTimers.set(
                  id,
                  window.setTimeout(() => {
                    fallbackTimers.delete(id);
                    if (played.has(id) || !onScreen.has(id)) return;
                    // Another takeover still playing: give this one its turn.
                    if (activeId || awaitingScroll || performance.now() < settleUntil) armFallback();
                    else reveal(id);
                  }, FALLBACK_MS),
                );
              armFallback();
            }
            continue;
          }

          onScreen.delete(id);
          clearTimer(dwellTimers, id);
          clearTimer(fallbackTimers, id);
          // Gone off the top: the visitor jumped or flung past it, so show it.
          if (entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 0) + 1) reveal(id);
        }
      },
      { rootMargin: `0px 0px -${Math.round((1 - TRIGGER_LINE) * 100)}% 0px`, threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));

    // A link jump skips every section before its destination: show them now,
    // so nothing above the visitor is left hidden.
    const onJump = (event: Event) => {
      const targetId = (event as CustomEvent<string>).detail;
      const targetIndex = sections.findIndex((section) => section.id === targetId);
      sections.slice(0, Math.max(0, targetIndex)).forEach((section) => {
        if (!played.has(section.id) && activeId !== section.id) reveal(section.id);
      });
    };
    window.addEventListener(TAKEOVER_JUMP_EVENT, onJump);

    // Keyboard users tabbing into a hidden section see it at once.
    const onFocusIn = (event: FocusEvent) => {
      const section = (event.target as Element | null)?.closest?.(TAKEOVER_SECTION_SELECTOR);
      if (section && byId.has(section.id)) reveal(section.id);
    };
    document.addEventListener("focusin", onFocusIn);

    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      window.removeEventListener(TAKEOVER_JUMP_EVENT, onJump);
      window.removeEventListener("scroll", onUserScroll);
      unlockScroll();
      window.clearTimeout(revealTimer);
      dwellTimers.forEach((timer) => window.clearTimeout(timer));
      fallbackTimers.forEach((timer) => window.clearTimeout(timer));
      finishRef.current = () => {};
      // Switching off (e.g. reduced motion turned on): show everything.
      root.classList.remove(TAKEOVER_ON_CLASS);
      sections.forEach((section) => {
        section.setAttribute(TAKEOVER_STATE_ATTR, "revealed");
        section.dispatchEvent(new CustomEvent(TAKEOVER_REVEAL_EVENT));
      });
      setTakeover(null);
    };
  }, [reduceMotion]);

  if (reduceMotion || !takeover) return null;

  return <TakeoverPanel key={takeover.key} takeover={takeover} onDone={() => finishRef.current()} />;
}

function TakeoverPanel({ takeover, onDone }: { takeover: Takeover; onDone: () => void }) {
  const { word, burstTone, panelTone, shape, tilt, inverted } = takeover;

  // Time-based, so finish on a timer rather than waiting on animation events.
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  });
  useEffect(() => {
    const timer = window.setTimeout(() => onDoneRef.current(), DURATION * 1000 + 60);
    return () => window.clearTimeout(timer);
  }, []);

  const shapeIndex = ((shape % BURST_SHAPES.length) + BURST_SHAPES.length) % BURST_SHAPES.length;
  const path = BURST_SHAPES[shapeIndex];
  const center = SHAPE_CENTERS[shapeIndex];
  const letters = [...word];
  // Long words punch in faster, so the last letter always lands by the same
  // moment (LETTER_START + LETTER_WINDOW), before the hold and the blast-out.
  const stagger = letters.length > 1 ? Math.min(LETTER_STAGGER, LETTER_WINDOW / (letters.length - 1)) : 0;
  const style = {
    "--tk-tilt": `${tilt}deg`,
    "--tk-cx": center.x,
    "--tk-cy": center.y,
  } as CSSProperties;

  // Measure the word before the first paint and grow the star to fit it (or,
  // past the screen's limit, shrink the word). offsetWidth ignores the letters'
  // punch-in transforms, so this is the word's settled size.
  const rootRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const root = rootRef.current;
    const burst = burstRef.current;
    const wordEl = wordRef.current;
    if (!root || !burst || !wordEl) return;
    // Start from the defaults each time, so running twice (React dev mode)
    // measures the same thing and lands on the same result.
    root.style.removeProperty("--tk-burst-w");
    wordEl.style.removeProperty("--tk-word-scale");
    const base = burst.offsetWidth;
    const needed = wordEl.offsetWidth / WORD_MAX_WIDTH;
    if (needed <= base) return;
    // The star is 3:2, so its height limit becomes a width limit of 1.5x.
    const maxWidth = Math.max(base, Math.min(window.innerWidth * STAR_MAX_VW, window.innerHeight * STAR_MAX_VH * 1.5));
    const width = Math.min(needed, maxWidth);
    root.style.setProperty("--tk-burst-w", `${width}px`);
    if (needed > width) wordEl.style.setProperty("--tk-word-scale", String(WORD_SCALE * (width / needed)));
  }, []);

  return (
    <div
      ref={rootRef}
      className={`takeover tk-panel-tone-${panelTone} tk-burst-tone-${burstTone}${inverted ? " takeover--inverted" : ""}`}
      style={style}
      aria-hidden="true"
    >
      <m.div
        className="tk-panel"
        initial={{ x: "-110%", skewX: -8 }}
        animate={{ x: ["-110%", "0%", "0%", "110%"] }}
        transition={{ duration: DURATION, times: [0, 0.22, 0.72, 1], ease: ["easeOut", "linear", "easeIn"] }}
      >
        <div className="tk-edge tk-edge--leading" />
        <div className="tk-edge tk-edge--trailing" />
      </m.div>

      <m.div
        className="tk-lines"
        initial={{ scale: 1.9, opacity: 0 }}
        animate={{ scale: [1.9, 1.9, 1, 1, 2.4, 2.4], opacity: [0, 0, 0.9, 0.9, 0, 0] }}
        transition={{ duration: DURATION, times: [0, 0.12, 0.4, 0.68, 0.9, 1], ease: "easeOut" }}
      >
        <svg viewBox="-800 -400 1600 800" preserveAspectRatio="xMidYMid slice" focusable="false">
          <path d={SPEED_LINES} />
        </svg>
      </m.div>

      <m.div
        ref={burstRef}
        className="tk-burst"
        initial={{ scale: 0.2, rotate: -28, opacity: 0, y: "0%" }}
        animate={{
          scale: [0.2, 0.2, 1.18, 1, 1, 1.7, 1.7],
          rotate: [-28, -28, tilt + 9, tilt, tilt, tilt + 12, tilt + 12],
          opacity: [0, 0, 1, 1, 1, 0, 0],
          y: ["0%", "0%", "0%", "0%", "0%", "-20%", "-20%"],
        }}
        transition={{
          duration: DURATION,
          times: [0, 0.22, 0.33, 0.42, 0.7, 0.9, 1],
          ease: ["linear", "easeOut", "easeInOut", "linear", "easeIn", "linear"],
        }}
      >
        <svg className="tk-burst-svg" viewBox="0 0 240 160" focusable="false">
          <path className="tk-burst-shadow" d={path} transform="translate(6 6)" />
          <path className="tk-burst-shape" d={path} />
        </svg>

        <span ref={wordRef} className="tk-word">
          {letters.map((letter, index) => (
            <m.span
              key={`${letter}-${index}`}
              className="tk-letter"
              initial={{ scale: 2.6, y: "-35%", opacity: 0 }}
              animate={{ scale: 1, y: "0%", opacity: 1 }}
              transition={{
                delay: (LETTER_START + index * stagger) * DURATION,
                duration: LETTER_LENGTH * DURATION,
                ease: "easeOut",
                opacity: {
                  delay: (LETTER_START + index * stagger) * DURATION,
                  duration: LETTER_LENGTH * DURATION * 0.45,
                },
              }}
            >
              {letter}
            </m.span>
          ))}
        </span>
      </m.div>
    </div>
  );
}
