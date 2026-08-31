"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { WhatsAppLink } from "./WhatsAppButton";

const SESSION_FLAG = "evs_exit_intent_shown";

export default function ExitIntent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 767px)").matches) return;

    try {
      if (window.sessionStorage.getItem(SESSION_FLAG)) return;
    } catch {
      // sessionStorage indisponível — segue sem a checagem de dedupe.
    }

    let triggered = false;

    function handleMouseLeave(event: MouseEvent) {
      if (triggered || event.clientY > 0) return;
      triggered = true;
      try {
        window.sessionStorage.setItem(SESSION_FLAG, "1");
      } catch {
        // ignora
      }
      setShow(true);
    }

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/25 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Antes de sair"
    >
      <div className="relative w-full max-w-sm rounded-2xl border border-border bg-surface p-7 shadow-[0_24px_60px_-20px_rgba(14,31,60,0.35)]">
        <button
          type="button"
          onClick={() => setShow(false)}
          aria-label="Fechar"
          className="absolute right-4 top-4 text-muted transition-colors hover:text-ink"
        >
          <X size={18} strokeWidth={1.8} aria-hidden="true" />
        </button>

        <p className="pr-6 font-display text-lg font-semibold text-navy">
          Antes de sair...
        </p>
        <p className="mt-2.5 text-[14px] leading-relaxed text-ink/75">
          Ainda tem dúvidas sobre o preenchimento do seu DS-160? Fale com
          a gente pelo WhatsApp.
        </p>
        <div className="mt-6">
          <WhatsAppLink
            location="exit_intent"
            messageKey="exitIntent"
            className="w-full"
          >
            Quero preencher meu DS-160
          </WhatsAppLink>
        </div>
      </div>
    </div>
  );
}
