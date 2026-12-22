"use client";

import { useEffect, useState } from "react";
import { getConsent, onConsentReopen, setConsent } from "@/lib/consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getConsent() === null); // eslint-disable-line react-hooks/set-state-in-effect -- leitura de storage só é possível após montar no cliente
    return onConsentReopen(() => setVisible(true));
  }, []);

  // Enquanto o aviso está aberto, a barra fixa do celular fica escondida
  // (ver .barra-fixa em globals.css), para um não cobrir o outro.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-cookie-aberto", visible);
  }, [visible]);

  if (!visible) return null;

  function choose(value: "accepted" | "rejected") {
    const revoking = value === "rejected" && getConsent() === "accepted";
    setConsent(value);
    setVisible(false);
    // Scripts já carregados só saem da página com um recarregamento.
    if (revoking) window.location.reload();
  }

  return (
    <section
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-[70] flex items-center gap-4 bg-ink py-3 outline-1 outline-white/20 pl-5 pr-3 text-bg sm:left-auto sm:right-[var(--margem)] sm:bottom-[var(--margem)] lg:max-xl:bottom-32 xl:right-[12.5vw] sm:rounded-full sm:py-2 sm:pl-6 sm:pr-2"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <p className="flex-1 text-sm leading-snug">
        Podemos usar cookies de análise e marketing?
      </p>
      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          onClick={() => choose("rejected")}
          className="min-h-11 cursor-pointer rounded-full px-3 text-sm font-medium text-bg underline decoration-bg/40 underline-offset-4 hover:decoration-bg"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="min-h-11 cursor-pointer rounded-full bg-bg px-5 text-sm font-medium text-ink transition-colors hover:bg-border"
        >
          Aceitar
        </button>
      </div>
    </section>
  );
}
