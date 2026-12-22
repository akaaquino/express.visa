"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";

const navItems = [
  { label: "Serviços", hash: "#preco" },
  { label: "Como funciona", hash: "#como-funciona" },
  { label: "Sobre nós", hash: "#sobre" },
  { label: "Dúvidas frequentes", hash: "#duvidas" },
];

export default function Header() {
  const isHome = usePathname() === "/";
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Transparente no topo; some ao descer e volta, sólido, ao subir.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 320);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Na home, só a âncora: evita recarregar a página quando a URL tem
  // parâmetros de campanha. Fora dela, as seções estão em "/".
  const to = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-500 focus-within:translate-y-0 ${
        hidden && !open ? "-translate-y-full" : ""
      } ${solid || open ? "bg-bg" : ""}`}
    >
      <div className="relative z-10 grid h-16 grid-cols-[1fr_auto] items-center px-[var(--margem)] lg:h-[4.5rem] lg:grid-cols-[1fr_auto_1fr]">
        <a
          href={isHome ? "#top" : "/"}
          onClick={() => setOpen(false)}
          aria-label={`${siteConfig.brandName}, início`}
          className="justify-self-start"
        >
          <Image
            src="/logo.svg"
            alt=""
            width={172}
            height={28}
            priority
            unoptimized
            className="h-5 w-auto lg:h-6"
          />
        </a>

        <nav className="hidden gap-9 lg:flex" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a key={item.hash} href={to(item.hash)} className="elo elo-oculto text-[0.9375rem] !font-normal">
              {item.label}
            </a>
          ))}
        </nav>

        <WhatsAppLink
          location="header"
          variant="plain"
          ctaName="Falar no WhatsApp"
          className="elo hidden justify-self-end text-[0.9375rem] lg:block"
        >
          Falar no WhatsApp
        </WhatsAppLink>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2 min-h-11 px-2 text-base font-medium lg:hidden"
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 flex h-dvh flex-col justify-between bg-bg px-[var(--margem)] pb-8 pt-28 transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-5" aria-label="Navegação móvel">
          {navItems.map((item, i) => (
            <a
              key={item.hash}
              href={to(item.hash)}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${80 + i * 55}ms` : "0ms" }}
              className={`t-monumental text-[2.6rem] transition-[transform,opacity] duration-700 ease-[var(--saida)] ${
                open ? "" : "translate-y-8 opacity-0"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <WhatsAppLink location="header_mobile" className="w-full">
          Quero preencher meu DS-160
        </WhatsAppLink>
      </div>
    </header>
  );
}
