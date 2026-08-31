"use client";

import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import SectionViewTracker from "./SectionViewTracker";
import { analytics } from "@/lib/analytics";

const faqs = [
  {
    question: "Preciso saber inglês para preencher o DS-160?",
    answer:
      "Não. Você fornece as informações em português, no nosso questionário, e nós realizamos o preenchimento do DS-160 no idioma exigido.",
  },
  {
    question: "Quanto custa?",
    answer:
      "R$ 199,90 por formulário, pagamento único. O valor não inclui assessoria completa, agendamento ou preparação para entrevista.",
  },
  {
    question: "Quais informações preciso fornecer?",
    answer:
      "Dados pessoais, familiares, profissionais e informações sobre a viagem pretendida. Nosso questionário organiza tudo isso por assunto, de forma simples.",
  },
  {
    question: "Quanto tempo leva o preenchimento?",
    answer:
      "Depende de quando você nos envia as informações completas. Assim que recebemos tudo, organizamos e preenchemos o formulário em poucos dias úteis.",
  },
  {
    question: "Vocês fazem o formulário para famílias?",
    answer:
      "Sim. Cada pessoa precisa de um DS-160 individual, incluindo crianças. Consulte condições especiais para múltiplos formulários da mesma família.",
  },
  {
    question: "Posso contratar somente o preenchimento?",
    answer:
      "Sim. Esse é exatamente o nosso serviço principal: o preenchimento do DS-160, sem exigir a contratação de uma assessoria completa.",
  },
  {
    question: "O serviço inclui o agendamento?",
    answer:
      "Não. Este serviço é exclusivo para o preenchimento do DS-160. O agendamento de entrevista é feito separadamente pelo próprio solicitante.",
  },
  {
    question: "Vocês garantem a aprovação do visto?",
    answer:
      "Nenhuma empresa pode garantir a aprovação do visto. A decisão sobre a concessão do visto é de responsabilidade das autoridades competentes dos Estados Unidos.",
  },
  {
    question: "O que acontece depois que o DS-160 é finalizado?",
    answer:
      "Você revisa as informações preenchidas, confirma que estão corretas e recebe a confirmação do formulário para usar nos próximos passos, como pagamento da taxa e agendamento da entrevista.",
  },
];

export default function FAQ() {
  return (
    <section id="duvidas" className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <SectionViewTracker onView={() => analytics.viewFaq()} />

        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Perguntas frequentes
          </h2>
        </Reveal>

        <Reveal className="mt-10">
          <div className="divide-y divide-border border-t border-border">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium text-ink marker:content-none">
                  {faq.question}
                  <Plus
                    size={18}
                    strokeWidth={1.8}
                    className="shrink-0 text-navy transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-[14px] leading-relaxed text-ink/75">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
