"use client";

import { useEffect, useRef } from "react";

export default function SectionViewTracker({
  onView,
}: {
  onView: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onView();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [onView]);

  return <div ref={ref} aria-hidden="true" className="h-px w-px" />;
}
