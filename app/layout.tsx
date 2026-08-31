import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import Analytics from "@/components/Analytics";
import CookieBanner from "@/components/CookieBanner";
import ExitIntent from "@/components/ExitIntent";
import "./globals.css";

// Fontes auto-hospedadas (variable fonts) para evitar dependência de
// fonts.googleapis.com em tempo de build/execução.
const inter = localFont({
  src: "./fonts/Inter.ttf",
  variable: "--font-inter",
  display: "swap",
});

const manrope = localFont({
  src: "./fonts/Manrope.ttf",
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: "Preenchimento de DS-160 | Visto Americano",
  description:
    "Preenchimento profissional do DS-160 para visto americano. Atendimento online em português. Você fornece as informações e nós cuidamos do formulário. R$ 199,90.",
  openGraph: {
    title: "Preenchimento de DS-160 | Visto Americano",
    description:
      "Preenchimento profissional do DS-160 para visto americano. Atendimento online em português. Você fornece as informações e nós cuidamos do formulário. R$ 199,90.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.companyName,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Preenchimento de DS-160 | Visto Americano",
    description:
      "Preenchimento profissional do DS-160 para visto americano. Atendimento online em português. Você fornece as informações e nós cuidamos do formulário. R$ 199,90.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Preenchimento de formulário DS-160",
  name: `Preenchimento de DS-160 — ${siteConfig.companyName}`,
  description:
    "Preenchimento profissional do formulário DS-160 para solicitação de visto americano, com atendimento em português.",
  provider: {
    "@type": "Organization",
    name: siteConfig.companyName,
    url: siteConfig.siteUrl,
  },
  areaServed: "BR",
  offers: {
    "@type": "Offer",
    price: "199.90",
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
    <html lang="pt-BR">
      <body
        className={`${inter.variable} ${manrope.variable} antialiased`}
      >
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
