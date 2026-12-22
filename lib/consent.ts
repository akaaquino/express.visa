// ---------------------------------------------------------------------------
// Consentimento de cookies (LGPD).
//
// O site funciona normalmente independente do consentimento — o que
// muda é se os scripts de terceiros (GA4, Meta Pixel) são carregados.
// Usa localStorage porque a escolha deve valer entre sessões, não só
// durante a visita atual.
// ---------------------------------------------------------------------------

const STORAGE_KEY = "evs_cookie_consent";
const EVENT_NAME = "evs-consent-changed";

export type ConsentValue = "accepted" | "rejected";

function isBrowser() {
  return typeof window !== "undefined";
}

export function getConsent(): ConsentValue | null {
  if (!isBrowser()) return null;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(value: ConsentValue): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // localStorage indisponível — o banner simplesmente reaparecerá.
  }
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: value }));
}

/**
 * Assina mudanças de consentimento (ex: quando o usuário clica em
 * "Aceitar" no banner). Retorna uma função de limpeza.
 */
export function onConsentChange(
  callback: (value: ConsentValue) => void
): () => void {
  if (!isBrowser()) return () => {};
  const handler = (event: Event) => {
    callback((event as CustomEvent<ConsentValue>).detail);
  };
  window.addEventListener(EVENT_NAME, handler);
  return () => window.removeEventListener(EVENT_NAME, handler);
}

const REOPEN_EVENT = "evs-consent-reopen";

/** Reabre o aviso de cookies (link "Preferências de cookies" no rodapé). */
export function reopenConsent(): void {
  window.dispatchEvent(new Event(REOPEN_EVENT));
}

export function onConsentReopen(callback: () => void): () => void {
  window.addEventListener(REOPEN_EVENT, callback);
  return () => window.removeEventListener(REOPEN_EVENT, callback);
}
