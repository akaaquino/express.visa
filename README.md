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

## Direção de arte

- **Ideia:** a janela de avião. O texto atravessa a janela e muda de cor
  dentro dela (duas camadas idênticas, a de cima recortada com `clip-path`).
- **Cores:** papel aquecido `#f7f6f3`, cinza `#eae9e4`, tinta `#17181b` e o
  marinho da marca `#0e1f3c` só em botões e logo.
- **Tipografia:** Inter Tight variável, 44 KB, em `app/fonts`.
- **Movimento:** CSS guiado pela rolagem (`animation-timeline`). Com
  "reduzir movimento" ligado no sistema, só esmaecimentos. Em
  navegadores sem suporte, `components/ScrollEffects.tsx` faz o mesmo.
- **Vidro:** classes `.vidro` e `.vidro-marinho` em `globals.css`; ajuste a
  transparência em `--opaco`.
- **Logos:** `public/logo.svg` (azul) e `public/logo-branca.svg` (branca).

### Fotografias

De `images.unsplash.com`, sob a licença do Unsplash (uso comercial livre).
Identificadores, para localizar a origem:

| Arquivo | Foto |
|---|---|
| `manhattan.jpg` | photo-1564249621695-200510ea676f |
| `saguao.jpg` | photo-1646947053493-9fdf3e9df08c |
| `asa.jpg` | photo-1788180602206-89669d62f335 |
| `golden-gate.jpg` | photo-1565385205944-ec393e6dc267 |
| `avenida.jpg` | photo-1512868567929-384904a22a9a |
| `monument-valley.jpg` | photo-1734375119887-460f4b97dfaa |
| `big-sur.jpg` | photo-1503276119451-51ac0fdc4668 |
| `estrada.jpg` | photo-1670844763152-81c99a307cf4 |

`anna-clara.png` é foto própria.

## Estrutura da página

```
Header        — barra de vidro flutuante
Hero          — título atravessando a janela, preço e botões
Problem       — campos reais do DS-160 que viram português ao rolar
HowItWorks    — cinco etapas; a janela troca de foto e número
Pricing       — preço, o que inclui e o que não inclui
FullService   — assessoria completa
Trust         — Anna Clara Crispim Caldas
Testimonials  — só aparece quando houver depoimentos reais
FAQ
FinalCTA      — a janela se abre até ocupar a tela
Footer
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
- Instagram da marca em `siteConfig.instagramUrl` (vazio = usa o da Anna Clara).
- Depoimentos reais em `testimonials`.
