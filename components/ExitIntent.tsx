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

  useEffect(() => {
    if (!show) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShow(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show]);

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) setShow(false);
      }}
    >
      <div className="relative w-full max-w-md rounded-[2rem] bg-white p-9">
        <button
          type="button"
          autoFocus
          onClick={() => setShow(false)}
          aria-label="Fechar"
          className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-fog text-navy transition-colors hover:bg-border"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <p
          id="exit-title"
          className="pr-12 text-3xl font-medium leading-tight tracking-[-0.03em] text-navy"
        >
          Ficou alguma dúvida?
        </p>
        <p className="mt-3 text-lg leading-snug text-muted">
          Pergunte pelo WhatsApp antes de decidir.
        </p>
        <WhatsAppLink
          location="exit_intent"
          messageKey="exitIntent"
          className="mt-7 w-full"
        >
          Tirar minha dúvida
        </WhatsAppLink>
      </div>
    </div>
  );
}
