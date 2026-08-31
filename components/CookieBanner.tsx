"use client";

import { useEffect, useState } from "react";
import { getConsent, setConsent } from "@/lib/consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getConsent() === null); // eslint-disable-line react-hooks/set-state-in-effect -- leitura de storage só é possível após montar no cliente
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-[70] border-t border-border bg-surface px-5 py-4 shadow-[0_-8px_24px_-12px_rgba(14,31,60,0.15)] md:bottom-0 md:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <p className="text-[13px] leading-relaxed text-ink/80">
          Usamos cookies para entender como você usa o site e melhorar sua
          experiência. Você pode aceitar ou recusar os cookies de análise
          e marketing.
        </p>
        <div className="flex shrink-0 justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setConsent("rejected");
              setVisible(false);
            }}
            className="rounded-full border border-border px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-navy/30"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => {
              setConsent("accepted");
              setVisible(false);
            }}
            className="rounded-full bg-navy px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-navy-soft"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}
