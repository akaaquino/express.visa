"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { getWhatsappUrl } from "@/lib/whatsapp";
import { getWhatsappOriginLabel, onUtmChange } from "@/lib/utm";
import { analytics } from "@/lib/analytics";
import { WhatsappMessageKey } from "@/config/site";

type Variant = "primary" | "secondary" | "ghost" | "inverse" | "plain";

/**
 * Origem paga da visita ("Google Ads", "Meta Ads"). É null no HTML do
 * servidor e se atualiza assim que a URL de chegada é lida no navegador.
 */
function useOriginLabel() {
  return useSyncExternalStore(onUtmChange, getWhatsappOriginLabel, () => null);
}

export function WhatsAppLink({
  children,
  messageKey = "default",
  location,
  ctaName,
  variant = "primary",
  className = "",
}: {
  children: React.ReactNode;
  messageKey?: WhatsappMessageKey;
  /** Onde o botão está: "hero", "pricing", "final_cta", "sticky_mobile"... */
  location: string;
  /** Nome do CTA para o evento click_cta. Se omitido, usa o texto do botão. */
  ctaName?: string;
  variant?: Variant;
  className?: string;
}) {
  const originLabel = useOriginLabel();

  const button =
    "inline-flex items-center justify-center rounded-full px-7 py-4 text-base font-medium transition-colors";
  const text =
    "inline-block font-medium underline decoration-1 underline-offset-[6px] transition-colors";

  const styles: Record<Variant, string> = {
    primary: `${button} bg-navy text-white hover:bg-blue`,
    secondary: `${button} bg-fog text-navy hover:bg-border`,
    inverse: `${button} bg-white text-navy hover:bg-fog`,
    ghost: `${text} text-navy decoration-navy/35 hover:decoration-navy`,
    plain: "",
  };

  return (
    <a
      href={getWhatsappUrl(messageKey, originLabel)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        const buttonText =
          ctaName ?? (typeof children === "string" ? children : messageKey);
        analytics.clickWhatsapp(location, buttonText);
        analytics.clickCta(buttonText, location);
        if (messageKey === "advisory") analytics.clickAssessoria(location);
      }}
      className={`${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

/** Barra fixa do celular. Aparece depois que o botão da abertura sai da tela. */
export default function WhatsAppFixedBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!entry.isIntersecting)
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div
      className="barra-fixa fixed inset-x-0 bottom-0 z-40 bg-white/90 px-4 pt-3 shadow-[0_-1px_0_var(--color-border)] backdrop-blur md:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <WhatsAppLink location="sticky_mobile" className="w-full">
        Quero preencher meu DS-160
      </WhatsAppLink>
    </div>
  );
}
