// ---------------------------------------------------------------------------
// Camada de tracking / funil de conversão.
//
// Nenhum ID de GA4 / Google Ads / Meta Pixel está fixo no código — eles
// vêm de variáveis de ambiente (ver config/site.ts). Os scripts de
// terceiros só são carregados depois que o usuário aceita cookies (ver
// components/CookieBanner.tsx) e somente se a variável correspondente
// estiver configurada na Vercel.
//
// Todas as funções abaixo são no-ops seguros quando os scripts ainda
// não foram carregados — nunca quebram a navegação ou os botões.
// ---------------------------------------------------------------------------

import { trackingConfig } from "@/config/site";
import { getStoredUtm } from "./utm";

type EventName =
  | "page_view"
  | "click_whatsapp"
  | "click_cta"
  | "click_assessoria"
  | "view_pricing"
  | "view_faq"
  | "scroll_depth";

type EventPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

function isBrowser() {
  return typeof window !== "undefined";
}

/**
 * "mobile" | "desktop", baseado na largura da viewport. Simples e
 * suficiente para o parâmetro `device` pedido nos eventos.
 */
function getDeviceType(): "mobile" | "desktop" {
  if (!isBrowser()) return "desktop";
  return window.innerWidth < 768 ? "mobile" : "desktop";
}

function getCurrentPage(): string {
  if (!isBrowser()) return "/";
  return window.location.pathname;
}

/**
 * Dispara um evento para GA4 (gtag) e Meta Pixel (fbq), caso estejam
 * presentes. Anexa automaticamente os UTMs da sessão, quando houver,
 * para permitir correlacionar conversões com a campanha de origem.
 */
export function trackEvent(name: EventName, payload: EventPayload = {}) {
  if (!isBrowser()) return;

  const utm = getStoredUtm();
  const fullPayload: EventPayload = {
    ...payload,
    utm_source: utm.source,
    utm_medium: utm.medium,
    utm_campaign: utm.campaign,
    utm_content: utm.content,
    utm_term: utm.term,
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", name, fullPayload);
  }

  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", name, fullPayload);
  }

  if (process.env.NODE_ENV === "development") {
    console.debug(`[analytics] ${name}`, fullPayload);
  }
}

/**
 * Garante que um evento só é disparado uma vez por sessão (usado para
 * view_pricing, view_faq e scroll_depth, que não devem repetir).
 */
function trackOnce(sessionFlag: string, name: EventName, payload: EventPayload = {}) {
  if (!isBrowser()) return;
  const flagKey = `evs_fired_${sessionFlag}`;
  try {
    if (window.sessionStorage.getItem(flagKey)) return;
    window.sessionStorage.setItem(flagKey, "1");
  } catch {
    // sessionStorage indisponível — dispara mesmo assim, sem dedupe.
  }
  trackEvent(name, payload);
}

export const analytics = {
  pageView: () => {
    trackEvent("page_view", { page: getCurrentPage(), device: getDeviceType() });
  },

  /**
   * Clique em qualquer botão de WhatsApp. `location` identifica onde o
   * botão está (ex: "hero", "pricing", "final_cta", "sticky_mobile").
   */
  clickWhatsapp: (location: string, buttonText?: string) => {
    const payload = {
      location,
      button_text: buttonText,
      page: getCurrentPage(),
      device: getDeviceType(),
    };
    trackEvent("click_whatsapp", payload);

    // Conversão do Google Ads. Exige o ID e o rótulo da conversão nas
    // variáveis de ambiente; sem eles, nada é enviado.
    const { googleAdsId, googleAdsConversionLabel } = trackingConfig;
    if (
      googleAdsId &&
      googleAdsConversionLabel &&
      isBrowser() &&
      typeof window.gtag === "function"
    ) {
      window.gtag("event", "conversion", {
        send_to: `${googleAdsId}/${googleAdsConversionLabel}`,
      });
    }

    // Sinaliza como lead para o Meta Pixel, além do evento customizado
    // acima — ajuda a otimização de campanhas no Meta Ads.
    if (isBrowser() && typeof window.fbq === "function") {
      window.fbq("track", "Lead", payload);
    }
  },

  clickCta: (ctaName: string, location: string) => {
    trackEvent("click_cta", { cta_name: ctaName, location });
  },

  clickAssessoria: (location: string) => {
    trackEvent("click_assessoria", { location });
  },

  viewPricing: () => trackOnce("view_pricing", "view_pricing"),
  viewFaq: () => trackOnce("view_faq", "view_faq"),

  /**
   * `percent` deve ser 25, 50, 75 ou 90. Cada valor só dispara uma vez
   * por sessão.
   */
  scrollDepth: (percent: 25 | 50 | 75 | 90) => {
    trackOnce(`scroll_${percent}`, "scroll_depth", { percent });
  },
};
