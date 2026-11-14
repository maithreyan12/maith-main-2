import { useEffect, useRef, useState } from "react";
import { getLenis } from "./useSmoothScroll";

/**
 * Tracks which section is currently in the viewport using IntersectionObserver.
 * Returns the id of the active section (without "#").
 */
export function useScrollSpy(sectionIds: string[], options?: IntersectionObserverInit): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current?.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Find the topmost visible section
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0.1,
        ...options,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current!.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [sectionIds, options]);

  return activeId;
}

/**
 * Smooth scroll to a section by its id.
 */
export function scrollToSection(id: string) {
  const el = document.getElementById(id.replace("#", ""));
  if (el) scrollToElement(el);
}

/**
 * Smooth scroll so `el` sits `offset` px below the top of the screen.
 *
 * Sections above load and animate in while the page scrolls past them, so the
 * target can move after the scroll starts (Projects moved ~1,250px down on a
 * phone). When the scroll ends we check where the target really is and finish
 * the trip with a short follow-up scroll, up to a few times.
 */
export function scrollToElement(el: HTMLElement, offset = 0, tries = 3) {
  const lenis = getLenis();
  if (!lenis) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const settle = (left: number) => {
    const drift = el.getBoundingClientRect().top - offset;
    if (Math.abs(drift) > 4 && left > 0) {
      lenis.scrollTo(el, { offset: -offset, duration: 0.45, onComplete: () => settle(left - 1) });
    }
  };
  lenis.scrollTo(el, { offset: -offset, duration: 1.2, onComplete: () => settle(tries) });
}
