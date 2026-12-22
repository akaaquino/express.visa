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
      className="vidro !fixed inset-x-3 bottom-3 z-[70] flex items-center gap-2 rounded-full py-2 pl-6 pr-2 text-ink [--opaco:0.78]! sm:left-auto sm:right-[var(--margem)] sm:bottom-[var(--margem)] lg:max-xl:bottom-3 lg:max-xl:right-3 xl:right-[12.5vw]"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <p className="flex-1 text-sm leading-snug">
        Podemos usar cookies de análise e marketing?
      </p>
      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          onClick={() => choose("rejected")}
          className="vidro min-h-11 cursor-pointer rounded-full px-4 text-sm font-medium"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="vidro vidro-marinho min-h-11 cursor-pointer rounded-full px-5 text-sm font-medium"
        >
          Aceitar
        </button>
      </div>
    </section>
  );
}
