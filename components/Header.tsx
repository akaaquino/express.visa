"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";

const navItems = [
  { label: "Como funciona", hash: "#como-funciona" },
  { label: "Preço", hash: "#preco" },
  { label: "Quem atende", hash: "#quem-atende" },
  { label: "Dúvidas", hash: "#duvidas" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fora da home, as seções só existem em "/". Na home, usar só a âncora
  // evita recarregar a página quando a URL tem parâmetros de campanha.
  const to = (hash: string) => (isHome ? hash : `/${hash}`);

  // Transparente sobre o céu da abertura; branco no restante.
  const onSky = isHome && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        onSky
          ? "on-sky text-white"
          : "bg-white/90 text-navy shadow-[0_1px_0_var(--color-border)] backdrop-blur"
      }`}
    >
      <div className="flex h-[4.5rem] items-center justify-between px-5 md:px-8">
        <a href={isHome ? "#top" : "/"} aria-label={`${siteConfig.brandName}, início`}>
          <Image
            src={onSky ? "/logo-branca.svg" : "/logo.svg"}
            alt=""
            width={172}
            height={28}
            priority
            unoptimized
            className="h-6 w-auto md:h-7"
          />
        </a>

        <nav
          className={`hidden items-center gap-1 rounded-full p-1 lg:flex ${
            onSky ? "bg-white/15 backdrop-blur-md" : "bg-fog"
          }`}
          aria-label="Navegação principal"
        >
          {navItems.map((item) => (
            <a
              key={item.hash}
              href={to(item.hash)}
              className={`rounded-full px-4 py-2 text-[15px] transition-colors ${
                onSky ? "hover:bg-white/20" : "hover:bg-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <WhatsAppLink
          location="header"
          variant="plain"
          ctaName="Falar no WhatsApp"
          className={`hidden rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors lg:block ${
            onSky
              ? "bg-white text-navy hover:bg-fog"
              : "bg-navy text-white hover:bg-blue"
          }`}
        >
          Falar no WhatsApp
        </WhatsAppLink>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${
            onSky ? "bg-white/15 backdrop-blur-md" : "bg-fog"
          }`}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="px-5 pb-7 lg:hidden">
          <nav className="flex flex-col" aria-label="Navegação móvel">
            {navItems.map((item) => (
              <a
                key={item.hash}
                href={to(item.hash)}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 text-2xl font-medium tracking-tight"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <WhatsAppLink location="header_mobile" className="mt-6 w-full">
            Quero preencher meu DS-160
          </WhatsAppLink>
        </div>
      )}
    </header>
  );
}
