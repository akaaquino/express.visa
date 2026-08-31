"use client";

import { useEffect } from "react";
import { analytics } from "@/lib/analytics";

const THRESHOLDS = [25, 50, 75, 90] as const;

export default function ScrollDepthTracker() {
  useEffect(() => {
    let ticking = false;

    function handleScroll() {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const viewportHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;

        if (docHeight <= viewportHeight) {
          ticking = false;
          return;
        }

        const percentScrolled =
          ((scrollTop + viewportHeight) / docHeight) * 100;

        for (const threshold of THRESHOLDS) {
          if (percentScrolled >= threshold) {
            analytics.scrollDepth(threshold);
          }
        }

        ticking = false;
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return null;
}
