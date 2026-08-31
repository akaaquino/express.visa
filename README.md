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

## Marca em processo de naming

O nome da marca ainda não está definido. Em vez de "Express Visa
Solution", o site usa a variável `BRAND_NAME` em `config/site.ts`:

```ts
export const BRAND_NAME = "[NOME DA MARCA]";
```

Quando o nome for escolhido, troque só esse valor — todo o site (header,
footer, metadados, schema.org, páginas legais) lê daqui. Não há nome
hardcoded em nenhum componente. O logo antigo (com "Express Visa
Solution" desenhado no SVG) foi removido de `public/` — o header usa
texto simples até haver um logo definitivo.

## Estrutura da página

```
Header
Hero              — headline + preço + CTA principal
Problem           — dores específicas do preenchimento
Comparison        — "sozinho" vs "com a nossa equipe"
HowItWorks        — 5 passos
Included          — o que está incluso no serviço
Pricing           — "Só precisa do DS-160?" + R$ 199,90
FullService       — upsell de assessoria completa (menor, secundário)
Trust             — quem está por trás do atendimento (placeholders reais)
Testimonials      — só exibe depoimentos reais; sem eles, mostra um
                    bloco de confiança neutro (nunca placeholder falso)
FAQ               — objeções principais
FinalCTA
Footer
WhatsAppFixedBar  — barra fixa mobile
```

Canadá e México foram removidos da comunicação principal — a página é
exclusivamente sobre visto americano. `components/Destinations.tsx` e
os dados em `config/site.ts` (`destinations`, mensagens `canada`/
`mexico`) continuam no projeto, não usados, prontos para futuras
páginas `/canada` e `/mexico`.

## Variáveis de ambiente (todas opcionais)

Ver `.env.example`. Sem elas, o site funciona normal, só sem tracking:

```
NEXT_PUBLIC_GA_ID              Google Analytics 4 (G-XXXXXXXXXX)
NEXT_PUBLIC_GOOGLE_ADS_ID       Google Ads (AW-XXXXXXXXX)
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

- Definir o nome da marca (`BRAND_NAME` em `config/site.ts`) e um
  logo/identidade visual definitivos.
- Cadastrar as variáveis de ambiente de tracking na Vercel (opcional).
- Substituir `[INSTAGRAM]` em `config/site.ts`.
- Preencher `trustProfile` (foto, nome, cargo, experiência real,
  Instagram) em `config/site.ts`.
- Adicionar depoimentos reais ao array `testimonials` quando houver.
- Preencher os dados jurídicos reais (razão social, CNPJ, endereço,
  e-mail do encarregado de dados) em `app/privacidade/page.tsx` e
  `app/termos/page.tsx`.
