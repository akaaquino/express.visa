// ---------------------------------------------------------------------------
// Captura e persistência de UTMs durante a sessão.
//
// Fluxo:
// 1. Ao carregar a página, `captureUtmFromUrl` lê ?utm_source=... da URL.
// 2. Se houver pelo menos um parâmetro utm_*, salva no sessionStorage.
// 3. `getStoredUtm` lê esses valores para anexar aos eventos de
//    analytics e à mensagem de WhatsApp (atribuição de origem do lead).
//
// Usa sessionStorage (não localStorage) porque a atribuição só precisa
// valer para a sessão de navegação atual.
// ---------------------------------------------------------------------------

const STORAGE_KEY = "evs_utm";

export type UtmParams = {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
};

const UTM_KEYS: Array<[keyof UtmParams, string]> = [
  ["source", "utm_source"],
  ["medium", "utm_medium"],
  ["campaign", "utm_campaign"],
  ["content", "utm_content"],
  ["term", "utm_term"],
];

const GOOGLE_CLICK_IDS = ["gclid", "gbraid", "wbraid"];

const CHANGE_EVENT = "evs-utm-changed";

/** Avisa quando a origem da visita é capturada. Retorna a limpeza. */
export function onUtmChange(callback: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, callback);
  return () => window.removeEventListener(CHANGE_EVENT, callback);
}

function isBrowser() {
  return typeof window !== "undefined";
}

/**
 * Lê os utm_* da URL atual e persiste no sessionStorage, caso existam.
 * Chamado uma vez ao montar a aplicação (ver components/Analytics.tsx).
 */
export function captureUtmFromUrl(): void {
  if (!isBrowser()) return;

  const params = new URLSearchParams(window.location.search);
  const found: UtmParams = {};
  let hasAny = false;

  for (const [key, param] of UTM_KEYS) {
    const value = params.get(param);
    if (value) {
      found[key] = value;
      hasAny = true;
    }
  }

  // O Google Ads marca o clique com gclid/gbraid/wbraid (marcação
  // automática) e nem sempre envia utm_*. Sem isto, esses leads chegariam
  // sem origem.
  if (!hasAny && GOOGLE_CLICK_IDS.some((id) => params.get(id))) {
    found.source = "google";
    found.medium = "cpc";
    hasAny = true;
  }

  if (hasAny) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
    } catch {
      // sessionStorage indisponível (modo privado, etc.) — segue sem UTM.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }
}

/**
 * Retorna os UTMs salvos nesta sessão, ou {} se nenhum foi capturado.
 */
export function getStoredUtm(): UtmParams {
  if (!isBrowser()) return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UtmParams) : {};
  } catch {
    return {};
  }
}

/**
 * Rótulo curto e discreto de origem paga, usado na mensagem de
 * WhatsApp (ex: "Origem: Google Ads"). Retorna null para tráfego
 * orgânico/direto/referência — não adiciona ruído nesses casos.
 */
export function getWhatsappOriginLabel(): string | null {
  const utm = getStoredUtm();
  if (!utm.source) return null;

  const source = utm.source.toLowerCase();
  const medium = (utm.medium || "").toLowerCase();

  if (source.includes("google") && /cpc|ppc|ads|paid/.test(medium)) {
    return "Google Ads";
  }
  if (source.includes("facebook") || source.includes("instagram") || source.includes("meta")) {
    return "Meta Ads";
  }
  if (source === "google") {
    return "Google";
  }
  return null;
}
