"use client";

import { useEffect, type RefObject } from "react";

interface ParallaxOptions {
  /**
   * 'hero' tracks 0..1 scroll departure of the hero section.
   * 'section' tracks:
   *   --sec-p in [-1, 1] (0 when section center aligns with viewport center)
   *   --enter-p in [0, 1] (0 as section approaches bottom, 1 as it settles into view)
   */
  mode: "hero" | "section";
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function useScrollParallax(
  ref: RefObject<HTMLElement | null>,
  { mode }: ParallaxOptions
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 768px)");

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Keep full cinematic amplitude on desktop; scale gently for mobile & reduced-motion
      let depthScale = desktopQuery.matches ? 1 : 0.45;
      if (motionQuery.matches) {
        depthScale *= 0.3;
      }
      el.style.setProperty("--parallax-scale", depthScale.toFixed(2));

      if (mode === "hero") {
        const heroHeight = Math.max(rect.height, 450);
        const progress = clamp(-rect.top / heroHeight, 0, 1);
        el.style.setProperty("--hero-p", progress.toFixed(4));
      } else {
        const elCenter = rect.top + rect.height * 0.5;
        const viewCenter = vh * 0.5;
        const normRange = Math.max(vh * 0.72 + rect.height * 0.45, 380);
        const secP = clamp((viewCenter - elCenter) / normRange, -1, 1);

        const enterStart = vh * 1.02;
        const enterEnd = vh * 0.28;
        const enterP = clamp((enterStart - rect.top) / Math.max(enterStart - enterEnd, 1), 0, 1);

        el.style.setProperty("--sec-p", secP.toFixed(4));
        el.style.setProperty("--enter-p", enterP.toFixed(4));
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    motionQuery.addEventListener("change", schedule);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motionQuery.removeEventListener("change", schedule);
    };
  }, [ref, mode]);
}
