"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { getWhatsappUrl } from "@/lib/whatsapp";
import { getWhatsappOriginLabel, onUtmChange } from "@/lib/utm";
import { analytics } from "@/lib/analytics";
import { WhatsappMessageKey } from "@/config/site";

type Variant = "primary" | "secondary" | "ghost" | "inverse" | "glass" | "plain";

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

  const styles: Record<Variant, string> = {
    primary: "botao",
    secondary: "botao botao-claro",
    inverse: "botao botao-branco vidro",
    glass: "botao vidro vidro-marinho",
    ghost: "elo",
    plain: "",
  };
  const isButton = styles[variant].startsWith("botao");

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
      {isButton ? <span data-texto={children}>{children}</span> : children}
    </a>
  );
}

/** Barra fixa do celular. Aparece quando nenhum botão grande está na tela. */
export default function WhatsAppFixedBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const final = document.querySelector(".final");
    // Some também na chamada final, que já tem o próprio botão.
    const inView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) inView.add(target);
        else inView.delete(target);
      }
      setVisible(inView.size === 0);
    });
    observer.observe(hero);
    if (final) observer.observe(final);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div
      className="barra-fixa fixed inset-x-0 bottom-0 z-40 px-4 md:hidden"
      style={{ paddingBottom: "calc(1rem + env(safe-area-inset-bottom))" }}
    >
      <WhatsAppLink location="sticky_mobile" variant="glass" className="w-full">
        Quero preencher meu DS-160
      </WhatsAppLink>
    </div>
  );
}
