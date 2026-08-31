// ---------------------------------------------------------------------------
// Configuração central do site.
// Textos, preço, WhatsApp, redes sociais e IDs de tracking ficam todos
// aqui. Nenhum outro arquivo deveria precisar de edição manual para
// esse tipo de ajuste.
// ---------------------------------------------------------------------------

export const siteConfig = {
  companyName: "Express Visa Solution",
  serviceName: "Preenchimento de DS-160",
  tagline: "Preenchimento profissional do DS-160",

  // Apenas dígitos, com código do país. Ex: 5511999999999
  whatsappNumber: "5562991414099",

  // Preço do produto de entrada (preenchimento do DS-160). Fixo — não é
  // "a partir de": esse é o valor cobrado pelo formulário.
  price: "R$ 199,90",

  instagramUrl: "https://instagram.com/[INSTAGRAM]",

  // Páginas legais (conteúdo real, com placeholders onde faltam dados
  // jurídicos da empresa — ver app/privacidade e app/termos).
  privacyPolicyUrl: "/privacidade",
  termsUrl: "/termos",

  // URL de produção atual na Vercel. Atualize quando o domínio próprio
  // (ex: expressvisasolution.com.br) estiver configurado.
  siteUrl: "https://express-visa-rust.vercel.app",
} as const;

// ---------------------------------------------------------------------------
// IDs de rastreamento. Todos vêm de variáveis de ambiente — nenhum ID
// fica hardcoded no código. Se uma variável não estiver configurada na
// Vercel, o recurso correspondente simplesmente não é carregado e o
// site continua funcionando normalmente.
//
// Configure em: Vercel → Project Settings → Environment Variables
//   NEXT_PUBLIC_GA_ID              → Google Analytics 4 (ex: G-XXXXXXX)
//   NEXT_PUBLIC_GOOGLE_ADS_ID      → Google Ads (ex: AW-XXXXXXXXX)
//   NEXT_PUBLIC_META_PIXEL_ID      → Meta Pixel (ex: 000000000000000)
// ---------------------------------------------------------------------------
export const trackingConfig = {
  gaId: process.env.NEXT_PUBLIC_GA_ID || undefined,
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || undefined,
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || undefined,
} as const;

// ---------------------------------------------------------------------------
// Destinos atendidos além do produto de entrada (DS-160). Exibidos em
// uma seção secundária — o foco principal da página continua sendo o
// DS-160.
// ---------------------------------------------------------------------------
export const destinations = [
  {
    id: "usa",
    country: "Estados Unidos",
    form: "Formulário DS-160",
    description:
      "Preenchimento completo do DS-160 para solicitação do visto americano.",
  },
  {
    id: "canada",
    country: "Canadá",
    form: "Visto ou eTA",
    description:
      "Preenchimento do formulário de visto ou da autorização eletrônica de viagem, conforme sua necessidade.",
  },
  {
    id: "mexico",
    country: "México",
    form: "Visto ou FMM",
    description:
      "Preenchimento do formulário de visto consular ou da FMM, conforme sua necessidade.",
  },
] as const;

// ---------------------------------------------------------------------------
// Variantes de headline/CTA da Hero, preparadas para teste A/B manual.
// Troque `activeHeroVariant` para "B" para publicar a variante B — não
// há motor de A/B automático, é uma troca manual e simples.
// ---------------------------------------------------------------------------
export const heroVariants = {
  A: {
    headline: "Precisa preencher seu DS-160?",
    subheadline: "Nós cuidamos do preenchimento para você.",
    cta: "Quero preencher meu DS-160",
  },
  B: {
    headline: "Preencha seu DS-160 com mais tranquilidade.",
    subheadline: "Você fornece as informações, nós cuidamos do formulário.",
    cta: "Começar meu DS-160",
  },
} as const;

export const activeHeroVariant: keyof typeof heroVariants = "A";

export const whatsappMessages = {
  default:
    "Olá! Vim pela página e gostaria de contratar o preenchimento do meu DS-160.",
  pricing:
    "Olá! Vi que o preenchimento do DS-160 custa R$ 199,90 e gostaria de contratar.",
  family:
    "Olá! Gostaria de saber sobre o preenchimento de DS-160 para minha família.",
  advisory:
    "Olá! Gostaria de saber mais sobre a assessoria completa para visto americano.",
  usa: "Olá! Gostaria de consultar os valores para o preenchimento do DS-160 (Estados Unidos).",
  canada:
    "Olá! Gostaria de consultar os valores para o preenchimento do visto/eTA do Canadá.",
  mexico:
    "Olá! Gostaria de consultar os valores para o preenchimento do visto/FMM do México.",
  exitIntent:
    "Olá! Ainda tenho dúvidas sobre o preenchimento do meu DS-160.",
} as const;

export type WhatsappMessageKey = keyof typeof whatsappMessages;
