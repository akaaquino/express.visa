// ---------------------------------------------------------------------------
// Configuração central do site.
// Textos, preço, WhatsApp, redes sociais e IDs de tracking ficam todos
// aqui. Nenhum outro arquivo deveria precisar de edição manual para
// esse tipo de ajuste.
// ---------------------------------------------------------------------------

// A marca já tem nome definido: VISTOGO.
export const BRAND_NAME = "VISTOGO";

export const siteConfig = {
  brandName: BRAND_NAME,
  serviceName: "Preenchimento de DS-160",
  tagline: "Preenchimento profissional do DS-160 para visto americano",

  // Apenas dígitos, com código do país. Ex: 5511999999999
  whatsappNumber: "5562991414099",

  // Preço em número, usado nos dados estruturados (schema.org). Mantenha
  // igual ao `price` abaixo; todos os outros textos leem `price`.
  priceValue: "350.00",

  // Preço do produto de entrada (preenchimento do DS-160). Fixo — não é
  // "a partir de": esse é o valor cobrado pelo formulário.
  price: "R$ 350,00",

  // Instagram da marca. Enquanto estiver vazio, o rodapé usa o
  // Instagram da Anna Clara (trustProfile).
  instagramUrl: "",

  // Página oficial do DS-160, do governo dos EUA. Exibida no rodapé e no
  // FAQ para deixar claro que a VISTOGO é um serviço privado.
  officialFormUrl: "https://ceac.state.gov/genniv/",

  // Páginas legais (conteúdo real, com placeholders onde faltam dados
  // jurídicos da empresa — ver app/privacidade e app/termos).
  privacyPolicyUrl: "/privacidade",
  termsUrl: "/termos",

  // URL de produção atual na Vercel. Atualize quando o domínio próprio
  // estiver configurado.
  siteUrl: "https://vistogo.vercel.app",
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
//   NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL → rótulo da conversão de
//                                    clique no WhatsApp (ex: AbC-D_efG)
//   NEXT_PUBLIC_META_PIXEL_ID      → Meta Pixel (ex: 000000000000000)
// ---------------------------------------------------------------------------
export const trackingConfig = {
  gaId: process.env.NEXT_PUBLIC_GA_ID || undefined,
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || undefined,
  googleAdsConversionLabel:
    process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL || undefined,
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || undefined,
} as const;

// ---------------------------------------------------------------------------
// A pessoa por trás do atendimento (ver components/Trust.tsx).
// Só dados reais. Evite citar taxa de aprovação: o próprio site afirma que
// ninguém pode garantir o visto.
// ---------------------------------------------------------------------------
export const trustProfile = {
  photo: "/images/anna-clara.png",
  name: "Anna Clara Crispim Caldas",
  role: "Especialista em visto americano e fundadora da VISTOGO",
  bio: "Mais de 10 anos de experiência em assessoria de vistos para os Estados Unidos, com foco em análise documental, orientação de candidatos e preparação para o processo consular.",
  instagramHandle: "@annaclaracandrade",
  instagramUrl: "https://www.instagram.com/annaclaracandrade/",
} as const;

// ---------------------------------------------------------------------------
// Depoimentos reais de clientes. Vazio por padrão — a seção de prova
// social só exibe conteúdo real, nunca placeholders fictícios. Adicione
// itens aqui assim que houver depoimentos reais (ver
// components/Testimonials.tsx).
// ---------------------------------------------------------------------------
export type Testimonial = {
  quote: string;
  name: string;
  location: string;
};

export const testimonials: Testimonial[] = [];

// ---------------------------------------------------------------------------
// Destinos além do DS-160 (Canadá, México). Não exibidos na landing
// principal — reservados para futuras páginas dedicadas (/canada,
// /mexico). Esta landing é exclusivamente sobre o visto americano.
// ---------------------------------------------------------------------------
export const destinations = [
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
    // Quebras de linha intencionais: as duas últimas atravessam a janela.
    lines: ["Você responde", "em português.", "A gente preenche", "o DS-160."],
    subheadline:
      "O formulário do visto americano, preenchido por quem conhece cada campo e conferido por você antes do envio.",
    cta: "Quero preencher meu DS-160",
  },
  B: {
    lines: ["Seu visto", "americano", "começa aqui,", "no DS-160."],
    subheadline:
      "Você fornece as informações. Nós cuidamos do preenchimento do seu DS-160.",
    cta: "Começar meu DS-160",
  },
} as const;

export const activeHeroVariant: keyof typeof heroVariants = "A";

export const whatsappMessages = {
  default: "Olá! Quero contratar o preenchimento do meu DS-160.",
  pricing: `Olá! Vi o serviço de preenchimento do DS-160 por ${siteConfig.price} e gostaria de contratar.`,
  family:
    "Olá! Gostaria de saber como funciona o preenchimento de DS-160 para minha família.",
  advisory:
    "Olá! Gostaria de conhecer a assessoria completa para visto americano.",
  exitIntent:
    "Olá! Ainda tenho dúvidas sobre o preenchimento do meu DS-160.",
  // Reservado para futuras páginas /canada e /mexico.
  canada:
    "Olá! Gostaria de consultar os valores para o preenchimento do visto/eTA do Canadá.",
  mexico:
    "Olá! Gostaria de consultar os valores para o preenchimento do visto/FMM do México.",
} as const;

export type WhatsappMessageKey = keyof typeof whatsappMessages;
