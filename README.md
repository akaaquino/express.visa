# Landing Page — Preenchimento DS-160 (Express Visa Solution)

Landing page em Next.js (App Router) + TypeScript + Tailwind CSS,
construída como máquina de captação para tráfego pago (Google Ads /
Meta Ads), com preenchimento do DS-160 como produto de entrada.

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse http://localhost:3000

## Estrutura

```
config/site.ts       Config central: nome, preço, WhatsApp, destinos,
                      IDs de tracking (via env vars), variantes A/B da Hero

lib/
  whatsapp.ts         Gera links wa.me com mensagem pré-preenchida +
                      atribuição discreta de origem (Google Ads/Meta Ads)
  analytics.ts        Funções de tracking (page_view, click_whatsapp,
                      click_cta, click_assessoria, view_pricing,
                      view_faq, scroll_depth)
  utm.ts              Captura e persiste UTMs da URL na sessão
  consent.ts          Consentimento de cookies (LGPD)

components/
  Analytics.tsx        Carrega GA4 / Google Ads / Meta Pixel (só após
                       consentimento) e dispara page_view
  CookieBanner.tsx     Banner de consentimento (Aceitar/Recusar)
  ExitIntent.tsx       Prompt discreto de saída (desktop, 1x por sessão)
  ScrollDepthTracker.tsx   25/50/75/90%, 1x por sessão
  SectionViewTracker.tsx   Sentinela para view_pricing / view_faq
  WhatsAppButton.tsx   Botão de WhatsApp (todas as variantes) + barra
                       fixa mobile com safe-area do iPhone

app/
  layout.tsx          Fontes, metadados, JSON-LD (schema.org), monta
                       Analytics/CookieBanner/ExitIntent
  page.tsx             Composição das seções, na ordem:
                       Hero → Prova de valor → Como funciona →
                       O que está incluso → Preço → Confiança →
                       Para quem é → Destinos (secundário) →
                       Depoimentos → FAQ → CTA final → Footer
  privacidade/page.tsx  Política de privacidade (LGPD)
  termos/page.tsx       Termos de uso
```

## Variáveis de ambiente (todas opcionais)

Ver `.env.example`. Se não configuradas, o site funciona normalmente
sem o recurso correspondente:

```
NEXT_PUBLIC_GA_ID              Google Analytics 4 (G-XXXXXXXXXX)
NEXT_PUBLIC_GOOGLE_ADS_ID       Google Ads (AW-XXXXXXXXX)
NEXT_PUBLIC_META_PIXEL_ID       Meta Pixel (só os dígitos)
```

Configure na Vercel em **Project → Settings → Environment Variables**.

## Consentimento de cookies

Os scripts de terceiros (GA4, Google Ads, Meta Pixel) só carregam
depois que o visitante clica em "Aceitar" no banner de cookies. A
captura de UTM e o evento `page_view` interno acontecem sempre, mas só
produzem efeito quando os scripts estiverem carregados.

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

Todos os eventos também recebem `utm_source`, `utm_medium`,
`utm_campaign`, `utm_content` e `utm_term` automaticamente, quando
capturados da URL de chegada.

## Como customizar

- **Preço, WhatsApp, Instagram, textos**: tudo em `config/site.ts`.
- **Variante de headline (teste A/B manual)**: troque
  `activeHeroVariant` em `config/site.ts` entre `"A"` e `"B"`.
- **Mensagens do WhatsApp**: `whatsappMessages` em `config/site.ts`.

## Deploy na Vercel

```bash
git add .
git commit -m "Sua mensagem"
git push
```

A Vercel faz o redeploy automático a cada push na branch conectada.

## Pendências antes de publicar

- Cadastrar as variáveis de ambiente de tracking na Vercel (opcional,
  mas necessário para medir campanhas).
- Substituir `[INSTAGRAM]` em `config/site.ts` pelo handle real.
- Substituir os placeholders de depoimentos em
  `components/Testimonials.tsx` (`[INSERIR DEPOIMENTO REAL]`) por
  depoimentos reais — nunca publicar depoimentos fictícios.
- Preencher os dados jurídicos reais (razão social, CNPJ, endereço,
  e-mail do encarregado de dados) em `app/privacidade/page.tsx` e
  `app/termos/page.tsx` — atualmente são placeholders entre colchetes.
- Configurar Google Ads: para conversões específicas (não só eventos
  GA4), será necessário criar uma "ação de conversão" no Google Ads e
  adicionar o `send_to` com o label da conversão — não incluído aqui
  por não haver um ID real ainda.
