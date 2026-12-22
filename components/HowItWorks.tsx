"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppButton";

const steps: {
  title: string;
  description: string;
  photo: string;
  sizes?: string;
}[] = [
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
    // Foto deitada em janela alta: precisa de mais largura que as outras.
    sizes: "(min-width: 768px) 90vw, 95vh",
  },
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const body = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    let frame = 0;

    function measure() {
      frame = 0;
      if (!body.current || !list.current) return;

      if (wide.matches) {
        // Computador: vale a última etapa que passou do meio da tela.
        const middle = window.innerHeight / 2;
        const passed = [...list.current.children].filter(
          (item) => item.getBoundingClientRect().top <= middle
        ).length;
        setActive(Math.max(0, passed - 1));
        return;
      }

      // Celular: a cena fica presa na tela e o avanço vem da rolagem.
      const { top, height } = body.current.getBoundingClientRect();
      const progress = -top / (height - window.innerHeight);
      const index = Math.floor(progress * steps.length);
      setActive(Math.min(steps.length - 1, Math.max(0, index)));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section
      id="como-funciona"
      className="px-[var(--margem)] pb-24 pt-24 md:py-[12vw]"
    >
      <h2 className="t-media sobe md:ml-[50vw]">
        Do primeiro contato à confirmação, em cinco etapas.
      </h2>

      <div ref={body} className="etapas-corpo">
        <div className="etapas-palco">
          <div className="etapas-coluna" aria-hidden="true">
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
                      sizes={step.sizes ?? "(min-width: 768px) 36vw, 80vw"}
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
            <div
              className="etapas-trilho"
              aria-hidden="true"
              style={{ "--avanco": (active + 1) / steps.length } as React.CSSProperties}
            >
              <span />
            </div>
            <ol ref={list} className="etapas-lista">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  data-posicao={
                    i === active ? "atual" : i < active ? "antes" : "depois"
                  }
                >
                  <h3 className="t-media !text-[clamp(1.75rem,3.3vw,4rem)]">
                    <span className="sr-only">Etapa {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="t-corpo mt-2 max-w-[24rem] text-muted md:mt-4">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="mt-6 md:ml-[53.4vw] md:mt-[2vw]">
        <WhatsAppLink location="how_it_works" className="w-full sm:w-auto">
          Quero começar
        </WhatsAppLink>
      </div>
    </section>
  );
}
