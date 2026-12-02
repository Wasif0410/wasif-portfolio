"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";

/** Live result of a media query; false on the server and during hydration. */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * Position, buttons and keys for a scroll-snap carousel. The browser does the
 * swiping; this only reads where the track is and scrolls it to a card.
 * Cards are the track's descendants marked with `data-carousel-cell`.
 */
export function useCarousel(count: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const [rawIndex, setRawIndex] = useState(0);
  const index = Math.min(rawIndex, Math.max(0, count - 1));

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // Distance from one card's start to the next one's.
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return null;
    const cells = track.querySelectorAll<HTMLElement>("[data-carousel-cell]");
    const step = cells.length > 1 ? cells[1].offsetLeft - cells[0].offsetLeft : track.clientWidth;
    return { track, step: Math.max(1, step) };
  }, []);

  const onScroll = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const measured = measure();
      if (!measured) return;
      const { track, step } = measured;
      const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
      // The last card can't snap to the start edge, so the end of the track counts as "last".
      const next = atEnd ? count - 1 : Math.round(track.scrollLeft / step);
      setRawIndex(Math.max(0, Math.min(count - 1, next)));
    });
  }, [count, measure]);

  const goTo = useCallback(
    (target: number) => {
      const measured = measure();
      if (!measured) return;
      const clamped = Math.max(0, Math.min(count - 1, target));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      measured.track.scrollTo({ left: clamped * measured.step, behavior: reduce ? "auto" : "smooth" });
      setRawIndex(clamped);
    },
    [count, measure],
  );

  const reset = useCallback(() => {
    trackRef.current?.scrollTo({ left: 0, behavior: "auto" });
    setRawIndex(0);
  }, []);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      // Only when the track itself has focus, so links inside the cards keep their keys.
      if (event.target !== event.currentTarget) return;
      const targets: Record<string, number> = {
        ArrowRight: index + 1,
        ArrowLeft: index - 1,
        Home: 0,
        End: count - 1,
      };
      if (!(event.key in targets)) return;
      event.preventDefault();
      goTo(targets[event.key]);
    },
    [count, goTo, index],
  );

  return { trackRef, index, goTo, reset, onScroll, onKeyDown };
}
