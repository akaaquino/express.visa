"use client";

import { Plus } from "lucide-react";
import { siteConfig } from "@/config/site";
import SectionViewTracker from "./SectionViewTracker";
import { analytics } from "@/lib/analytics";

const onView = () => analytics.viewFaq();

const link =
  "font-medium text-navy underline decoration-navy/35 decoration-1 underline-offset-4 hover:decoration-navy";

const faqs: { question: string; answer: React.ReactNode }[] = [
  {
    question: "Preciso saber inglês?",
    answer:
      "Não. Você responde ao nosso questionário em português e nós preenchemos o DS-160 em inglês.",
  },
  {
    question: "Quanto custa?",
    answer: `${siteConfig.price} por formulário, em pagamento único. A taxa consular do visto é paga à parte.`,
  },
  {
    question: "Quais informações vou precisar informar?",
    answer:
      "Dados pessoais, familiares e profissionais, além de informações sobre a viagem. O questionário separa tudo por assunto.",
  },
  {
    question: "Quanto tempo leva?",
    answer:
      "Depende de quando você envia as respostas completas. Com tudo em mãos, preenchemos o formulário em poucos dias úteis.",
  },
  {
    question: "Vocês atendem famílias?",
    answer:
      "Sim. Cada pessoa precisa de um DS-160 individual, inclusive crianças. Consulte as condições para mais de um formulário.",
  },
  {
    question: "Posso preencher o DS-160 sozinho?",
    answer: (
      <>
        Pode. O formulário está disponível sem custo no{" "}
        <a
          href={siteConfig.officialFormUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={link}
        >
          site oficial do governo dos Estados Unidos
        </a>
        . O que você contrata aqui é o nosso trabalho de preenchimento.
      </>
    ),
  },
  {
    question: "O agendamento da entrevista está incluso?",
    answer:
      "Não. Depois de receber a confirmação do DS-160, você mesmo paga a taxa e agenda a entrevista. Se quiser ajuda nessas etapas, pergunte pela assessoria completa.",
  },
  {
    question: "Vocês garantem a aprovação do visto?",
    answer:
      "Não, e nenhuma empresa pode garantir. Quem decide são as autoridades dos Estados Unidos.",
  },
];

export default function FAQ() {
  return (
    <section id="duvidas" className="px-5 pb-24 md:px-8 md:pb-40">
      <SectionViewTracker onView={onView} />

      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-8">
        <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.035em] text-navy md:text-6xl">
          Dúvidas
        </h2>

        <div className="border-b border-border">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-t border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-medium leading-snug tracking-[-0.015em] text-navy md:text-2xl [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus
                  size={24}
                  strokeWidth={1.5}
                  className="shrink-0 transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-[40rem] pb-8 text-lg leading-relaxed text-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
