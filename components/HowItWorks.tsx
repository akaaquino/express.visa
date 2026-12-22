"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppButton";

const steps = [
  {
    title: "Entre em contato",
    description: "Você conversa com a VISTOGO pelo WhatsApp.",
    photo: "/images/saguao.jpg",
  },
  {
    title: "Responda ao questionário",
    description: "As perguntas chegam em português, organizadas por assunto.",
    photo: "/images/asa.jpg",
  },
  {
    title: "Preenchemos o\u00a0DS\u2011160",
    description: "Nossa equipe passa suas respostas para o formulário em inglês.",
    photo: "/images/golden-gate.jpg",
  },
  {
    title: "Você confere",
    description: "Você revisa todas as informações antes da finalização.",
    photo: "/images/avenida.jpg",
  },
  {
    title: "Receba a confirmação",
    description: "Entregamos a confirmação do formulário preenchido.",
    photo: "/images/monument-valley.jpg",
  },
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!list.current) return;
    const items = [...list.current.children];
    const observer = new IntersectionObserver(
      () => {
        // A etapa ativa é a última que passou do meio da tela, mesmo que
        // uma rolagem rápida tenha pulado alguma no caminho.
        const middle = window.innerHeight / 2;
        const passed = items.filter(
          (item) => item.getBoundingClientRect().top <= middle
        ).length;
        setActive(Math.max(0, passed - 1));
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    for (const item of items) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="como-funciona" className="px-[var(--margem)] py-24 md:py-[12vw]">
      <h2 className="t-media sobe md:ml-[50vw]">
        Do primeiro contato à confirmação, em cinco etapas.
      </h2>

      <div className="mt-16 md:mt-[4vw] md:grid md:grid-cols-[50vw_1fr]">
        {/* Computador e tablet: a janela acompanha a leitura. */}
        <div className="hidden md:block" aria-hidden="true">
          <div className="etapas-visor">
            <span className="etapas-numero">{active + 1}</span>
            <div className="etapas-camada etapas-foto">
              <div>
                {steps.map((step, i) => (
                  <Image
                    key={step.photo}
                    src={step.photo}
                    alt=""
                    fill
                    quality={88}
                    sizes="(min-width: 768px) 26vw, 1px"
                    data-ativa={i === active}
                    className="object-cover"
                  />
                ))}
              </div>
              <span className="etapas-numero">{active + 1}</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="etapas-trilho hidden md:block" aria-hidden="true">
            <span style={{ transform: `scaleY(${(active + 1) / steps.length})` }} />
          </div>
          <ol ref={list}>
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="grid grid-cols-[7.2rem_1fr] items-center gap-x-5 py-5 md:flex md:min-h-[min(44svh,30vw)] md:flex-col md:items-start md:justify-center md:border-0 md:py-0 md:pl-[3.4vw]"
              >
                <div className="etapa-selo md:hidden" aria-hidden="true">
                  <b>{i + 1}</b>
                  <div>
                    <Image src={step.photo} alt="" fill sizes="116px" className="object-cover" />
                    <b>{i + 1}</b>
                  </div>
                </div>
                <div>
                  <h3 className="t-media !text-[clamp(1.55rem,3.3vw,4rem)]">
                    <span className="sr-only">Etapa {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="t-corpo mt-2 max-w-[24rem] text-muted md:mt-4">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-8 md:ml-[53.4vw] md:mt-[2vw]">
        <WhatsAppLink location="how_it_works" className="w-full sm:w-auto">
          Quero começar
        </WhatsAppLink>
      </div>
    </section>
  );
}
