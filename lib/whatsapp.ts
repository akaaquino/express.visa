import { siteConfig, whatsappMessages, WhatsappMessageKey } from "@/config/site";
import { getWhatsappOriginLabel } from "./utm";

/**
 * Monta o link do WhatsApp com mensagem pré-preenchida. Quando o
 * visitante veio de uma campanha paga reconhecida (Google Ads ou Meta
 * Ads), anexa discretamente uma linha de origem — sem UTMs, URLs ou
 * termos técnicos na mensagem que o cliente vê.
 *
 * Uso: getWhatsappUrl("family") ou getWhatsappUrl("Mensagem customizada")
 */
export function getWhatsappUrl(
  messageKeyOrText: WhatsappMessageKey | string = "default"
): string {
  const baseMessage =
    messageKeyOrText in whatsappMessages
      ? whatsappMessages[messageKeyOrText as WhatsappMessageKey]
      : messageKeyOrText;

  const originLabel = getWhatsappOriginLabel();
  const message = originLabel
    ? `${baseMessage}\n\nOrigem: ${originLabel}`
    : baseMessage;

  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}
