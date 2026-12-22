# Landing Page — Preenchimento DS-160

Landing page em Next.js (App Router) + TypeScript + Tailwind CSS,
construída como máquina de captação para tráfego pago (Google Ads /
Meta Ads), 100% focada no preenchimento do DS-160 (visto americano).

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse http://localhost:3000

## Marca: VISTOGO

A marca é **VISTOGO**, definida em `BRAND_NAME` (`config/site.ts`):

```ts
export const BRAND_NAME = "VISTOGO";
```

Se o nome mudar de novo, troque só esse valor — todo o site (header,
footer, metadados, schema.org, páginas legais) lê daqui. O logo usado
é `public/logo.svg` (o SVG oficial da VISTOGO, com o wordmark e o
ícone globo/avião em navy).

## Identidade visual

A forma que se repete é a **janela de avião** (`.janela` em
`app/globals.css`): preço na abertura, retrato e chamada final. Fonte
única, Instrument Sans (`app/fonts`). Cores nos tokens de `globals.css`.

- `public/logo.svg` (azul) e `public/logo-branca.svg` (branca), vetores
- `app/icon.svg`, `favicon.ico` e `apple-icon.png`: ícone do globo
- `public/images/ceu-*.jpg`: imagens feitas para o site, sem licença de
  terceiros
- `app/opengraph-image.jpg`: imagem de compartilhamento

## Estrutura da página

```
Header            — transparente sobre o céu, branco ao rolar
Hero              — título, preço na janela, botão e a marca em destaque
Problem           — por que contratar só o preenchimento
HowItWorks        — 5 passos, com quem faz cada um
Pricing           — preço, o que está e o que não está incluso
FullService       — assessoria completa (secundário)
Trust             — Anna Clara
Testimonials      — só aparece quando houver depoimentos reais
FAQ
FinalCTA
Footer            — avisos: empresa privada, sem garantia de visto
WhatsAppFixedBar  — barra fixa no celular, depois da abertura
```

`Destinations`, `Audience`, `ValueProof` e `HeroVisual` continuam no
projeto sem uso.

## Variáveis de ambiente (todas opcionais)

Ver `.env.example`. Sem elas, o site funciona normal, só sem tracking:

```
NEXT_PUBLIC_GA_ID              Google Analytics 4 (G-XXXXXXXXXX)
NEXT_PUBLIC_GOOGLE_ADS_ID       Google Ads (AW-XXXXXXXXX)
NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL  Rótulo da conversão de clique no WhatsApp
NEXT_PUBLIC_META_PIXEL_ID       Meta Pixel (só os dígitos)
```

Configure na Vercel em **Project → Settings → Environment Variables**.

## Consentimento de cookies

Os scripts de terceiros (GA4, Google Ads, Meta Pixel) só carregam
depois que o visitante clica em "Aceitar" no banner de cookies.

## Funil de conversão / eventos

| Evento | Quando dispara | Parâmetros |
|---|---|---|
| `page_view` | Carregamento da página | `page`, `device` |
| `scroll_depth` | Scroll atinge 25/50/75/90% (1x cada, por sessão) | `percent` |
| `view_pricing` | Seção de preço entra no viewport (1x por sessão) | — |
| `view_faq` | Seção de FAQ entra no viewport (1x por sessão) | — |
| `click_cta` | Qualquer CTA de WhatsApp clicado | `cta_name`, `location` |
| `click_whatsapp` | Qualquer botão de WhatsApp clicado | `location`, `button_text`, `page`, `device` |
| `click_assessoria` | Clique no CTA de assessoria completa | `location` |

`location` usado em: `hero`, `problem`, `how_it_works`, `pricing`,
`family`, `assessoria`, `final_cta`, `sticky_mobile`, `header`,
`header_mobile`, `exit_intent`.

Todos os eventos recebem `utm_source/medium/campaign/content/term`
automaticamente quando capturados da URL de chegada.

## Como customizar

- **Nome da marca, preço, WhatsApp, Instagram**: `config/site.ts`
- **Pessoa por trás do atendimento** (seção Trust): `trustProfile` em
  `config/site.ts`
- **Depoimentos reais**: adicione ao array `testimonials` em
  `config/site.ts` — a seção troca automaticamente do fallback neutro
  para os depoimentos reais assim que o array não estiver vazio
- **Variante de headline (teste A/B manual)**: troque
  `activeHeroVariant` entre `"A"` e `"B"` em `config/site.ts`

## Deploy na Vercel

```bash
git add .
git commit -m "sua mensagem"
git push
```

## Pendências antes de publicar

- Dados jurídicos reais (razão social, CNPJ, endereço, e-mails e datas) em
  `app/privacidade/page.tsx` e `app/termos/page.tsx`.
- Google Ads: criar a conversão "clique no WhatsApp" e cadastrar o ID e o
  rótulo na Vercel. Verificar antes a política de documentos
  governamentais do Google.
- Instagram da marca em `siteConfig.instagramUrl` (vazio = link oculto).
- Depoimentos reais em `testimonials`.
