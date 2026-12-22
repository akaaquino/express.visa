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
      className="fixed inset-x-3 bottom-3 z-[70] flex items-center gap-4 rounded-3xl bg-white p-3 pl-5 text-ink shadow-[0_12px_40px_-8px_rgb(14_31_60/0.35)] sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-[30rem]"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <p className="flex-1 text-sm leading-snug">
        Podemos usar cookies de análise e marketing?
      </p>
      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          onClick={() => choose("rejected")}
          className="min-h-11 cursor-pointer rounded-full bg-fog px-4 text-sm font-medium text-navy transition-colors hover:bg-border"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="min-h-11 cursor-pointer rounded-full bg-navy px-4 text-sm font-medium text-white transition-colors hover:bg-blue"
        >
          Aceitar
        </button>
      </div>
    </section>
  );
}
