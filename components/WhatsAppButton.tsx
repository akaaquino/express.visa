"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsappUrl } from "@/lib/whatsapp";
import { analytics } from "@/lib/analytics";
import { WhatsappMessageKey } from "@/config/site";

type Variant = "primary" | "secondary" | "ghost" | "inverse";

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
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-medium transition-all duration-200 focus-visible:outline-none";

  const styles: Record<Variant, string> = {
    primary:
      "bg-navy text-white hover:bg-navy-soft shadow-[0_4px_16px_-4px_rgba(14,31,60,0.35)] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-6px_rgba(14,31,60,0.4)]",
    secondary:
      "border border-border bg-surface text-ink hover:border-navy/30",
    ghost: "text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy",
    inverse: "bg-white text-navy hover:bg-white/90 hover:-translate-y-0.5",
  };

  return (
    <a
      href={getWhatsappUrl(messageKey)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        const buttonText =
          ctaName ?? (typeof children === "string" ? children : messageKey);
        analytics.clickWhatsapp(location, buttonText);
        analytics.clickCta(buttonText, location);
        if (messageKey === "advisory") analytics.clickAssessoria(location);
      }}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export default function WhatsAppFixedBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 px-4 pt-3 backdrop-blur supports-[backdrop-filter]:bg-surface/80 md:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <a
        href={getWhatsappUrl("default")}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          analytics.clickWhatsapp("sticky_mobile", "Quero preencher meu DS-160");
          analytics.clickCta("Quero preencher meu DS-160", "sticky_mobile");
        }}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-[15px] font-medium text-white"
        aria-label="Falar com um especialista no WhatsApp"
      >
        <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
        Quero preencher meu DS-160
      </a>
    </div>
  );
}
