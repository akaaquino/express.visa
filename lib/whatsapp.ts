import { siteConfig, whatsappMessages, WhatsappMessageKey } from "@/config/site";

/**
 * Monta o link do WhatsApp com mensagem pré-preenchida. Quando o
 * visitante veio de uma campanha paga reconhecida (Google Ads ou Meta
 * Ads), anexa discretamente uma linha de origem — sem UTMs, URLs ou
 * termos técnicos na mensagem que o cliente vê.
 *
 * A origem só existe no navegador, por isso é recebida como parâmetro
 * (ver WhatsAppLink): lida aqui, ela se perdia no HTML gerado no servidor.
 *
 * Uso: getWhatsappUrl("family") ou getWhatsappUrl("Mensagem customizada")
 */
export function getWhatsappUrl(
  messageKeyOrText: WhatsappMessageKey | string = "default",
  originLabel: string | null = null
): string {
  const baseMessage =
    messageKeyOrText in whatsappMessages
      ? whatsappMessages[messageKeyOrText as WhatsappMessageKey]
      : messageKeyOrText;

  const message = originLabel
    ? `${baseMessage}\n\nOrigem: ${originLabel}`
    : baseMessage;

  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}
