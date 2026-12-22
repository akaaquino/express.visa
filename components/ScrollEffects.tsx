"use client";

import { useEffect } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Conduz os movimentos de rolagem nos navegadores que ainda não têm
 * `animation-timeline` (Safari antigo no iPhone, por exemplo). Nos demais,
 * o CSS faz tudo sozinho e este componente não age.
 */
export default function ScrollEffects() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;

    const root = document.documentElement;
    root.dataset.rolagem = "js";
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const all = (selector: string) => [
      ...document.querySelectorAll<HTMLElement>(selector),
    ];
    const fields = all(".campo");
    const rising = all(".sobe");
    const drifting = all(".deriva img");
    const final = document.querySelector<HTMLElement>(".final");
    const frameEl = final?.querySelector<HTMLElement>(".final-quadro");
    const textEl = final?.querySelector<HTMLElement>(".final-texto");
    let frame = 0;

    function update() {
      frame = 0;
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      for (const el of fields) {
        el.toggleAttribute(
          "data-traduzido",
          el.getBoundingClientRect().top < vh * 0.55
        );
      }

      for (const el of rising) {
        // offset em vez do retângulo: o próprio deslocamento não conta.
        const { top } = (el.parentElement ?? el).getBoundingClientRect();
        const y = el.parentElement
          ? top + el.offsetTop - el.parentElement.offsetTop
          : top;
        const p = clamp((vh - y) / (vh * 0.3));
        el.style.opacity = String(p);
        if (!calm) el.style.transform = `translateY(${(1 - p) * 3.5}rem)`;
      }

      if (calm) return;

      for (const el of drifting) {
        const box = el.parentElement!.getBoundingClientRect();
        const p = clamp((vh - box.top) / (vh + box.height));
        el.style.transform = `scale(1.14) translateY(${p * 6 - 3}%)`;
      }

      if (final && frameEl && textEl) {
        const { top, height } = final.getBoundingClientRect();
        const p = -top / (height - vh);
        const open = 1 - clamp((p - 0.04) / 0.56);
        const small = vw < 768;
        const y = open * (small ? 20 : 14);
        const x = open * (small ? 20 : 36);
        const r = open * (small ? 30 : 14);
        frameEl.style.clipPath = `inset(${y}vh ${x}vw ${y}vh ${x}vw round ${r}vw)`;
        const t = clamp((p - 0.5) / 0.26);
        textEl.style.opacity = String(t);
        textEl.style.transform = `translateY(${(1 - t) * 2}rem)`;
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return null;
}
