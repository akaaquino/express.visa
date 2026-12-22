import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import Analytics from "@/components/Analytics";
import CookieBanner from "@/components/CookieBanner";
import ExitIntent from "@/components/ExitIntent";
import "./globals.css";

// Fonte auto-hospedada (variável, woff2 de 30 KB). A variável CSS precisa
// ficar no <html>: os tokens de globals.css são resolvidos em :root.
const instrument = localFont({
  src: "./fonts/InstrumentSans.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
});

const title = `Preenchimento do DS-160 para visto americano | ${siteConfig.brandName}`;
const description = `Você responde em português e nós preenchemos o DS-160, o formulário do visto americano. Você confere tudo antes do envio. ${siteConfig.price} por formulário.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Preenchimento de formulário DS-160",
  name: `Preenchimento de DS-160 — ${siteConfig.brandName}`,
  description:
    "Preenchimento profissional do formulário DS-160 para solicitação de visto americano, com atendimento em português.",
  provider: {
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
  },
  areaServed: "BR",
  offers: {
    "@type": "Offer",
    price: siteConfig.priceValue,
    priceCurrency: "BRL",
    url: siteConfig.siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={instrument.variable}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Analytics />
        {children}
        <CookieBanner />
        <ExitIntent />
      </body>
    </html>
  );
}
