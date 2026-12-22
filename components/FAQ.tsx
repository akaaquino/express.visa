"use client";

import { siteConfig } from "@/config/site";
import SectionViewTracker from "./SectionViewTracker";
import { analytics } from "@/lib/analytics";

const onView = () => analytics.viewFaq();

const link =
  "font-medium text-ink underline decoration-ink/40 decoration-1 underline-offset-4 hover:decoration-ink";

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
    question: "Quais informações vou precisar fornecer?",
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
    <section id="duvidas" className="px-[var(--margem)] pb-24 md:pb-[12vw]">
      <SectionViewTracker onView={onView} />

      <div className="grid gap-10 lg:grid-cols-[33vw_1fr] lg:gap-0">
        <h2 className="t-media lg:sticky lg:top-28 lg:self-start">
          Dúvidas
          <br className="hidden lg:block" /> frequentes
        </h2>

        <div className="border-b border-border">
          {faqs.map((faq) => (
            <details key={faq.question} name="duvidas" className="duvida border-t border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-[1.15em] text-[clamp(1.25rem,1.9vw,2.2rem)] font-[450] leading-[1.15] tracking-[-0.028em]">
                {faq.question}
                <span className="sinal" aria-hidden="true" />
              </summary>
              <p className="t-corpo max-w-[36rem] pb-9 pr-10 text-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
