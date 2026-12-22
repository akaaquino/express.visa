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
  const [night, setNight] = useState(false);

  // Como no iPhone, o vidro se adapta ao que está atrás da barra.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      setNight(
        [...document.querySelectorAll("main .escuro")].some((section) => {
          const { top, bottom, height } = section.getBoundingClientRect();
          // A chamada final começa como janela sobre papel claro: só conta
          // como escura depois que a foto alcança o topo da tela.
          const extra = height - vh;
          const opening =
            section.classList.contains("final") && extra > vh * 0.2;
          return top < (opening ? -extra * 0.5 : 40) && bottom > 40;
        })
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [isHome]);

  const dark = isHome && night && !open;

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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 lg:px-[calc(var(--margem)-1.4rem)]">
      <div
        className={`vidro relative z-10 grid h-14 grid-cols-[1fr_auto] items-center rounded-full px-[1.4rem] transition-colors duration-500 lg:grid-cols-[1fr_auto_1fr] ${
          dark ? "vidro-noite" : ""
        }`}
      >
        <a
          href={isHome ? "#top" : "/"}
          onClick={() => setOpen(false)}
          aria-label={`${siteConfig.brandName}, início`}
          className="justify-self-start"
        >
          <Image
            src={dark ? "/logo-branca.svg" : "/logo.svg"}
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
        className={`-inset-10 vidro !fixed flex flex-col justify-between px-[calc(2.5rem+var(--margem))] pb-[4.5rem] pt-[9.5rem] [--opaco:0.7]! transition-[opacity,visibility] duration-500 lg:hidden ${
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
        <WhatsAppLink location="header_mobile" variant="glass" className="w-full">
          Quero preencher meu DS-160
        </WhatsAppLink>
      </div>
    </header>
  );
}
