"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";

const navItems = [
  { label: "Como funciona", href: "#como-funciona" },
  { label: "O que está incluso", href: "#incluso" },
  { label: "Dúvidas", href: "#duvidas" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center" aria-label={siteConfig.brandName}>
          <Image
            src="/logo.svg"
            alt={siteConfig.brandName}
            width={200}
            height={32}
            priority
            unoptimized
            className="h-7 w-auto md:h-8"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14.5px] text-ink/80 transition-colors hover:text-navy"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <WhatsAppLink location="header" messageKey="default">
            Quero preencher meu DS-160
          </WhatsAppLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex h-10 w-10 items-center justify-center rounded-full text-navy md:hidden"
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-bg px-5 pb-6 pt-2 md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Navegação móvel">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-[15px] text-ink/85 hover:bg-surface"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3">
            <WhatsAppLink
              location="header_mobile"
              messageKey="default"
              className="w-full"
            >
              Quero preencher meu DS-160
            </WhatsAppLink>
          </div>
        </div>
      )}
    </header>
  );
}
