"use client";

import { Check, Minus } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";
import SectionViewTracker from "./SectionViewTracker";
import { analytics } from "@/lib/analytics";

const onView = () => analytics.viewPricing();

const included = [
  "Preenchimento do DS-160 em inglês",
  "Questionário e atendimento em português",
  "Orientação enquanto você reúne as informações",
  "Conferência das respostas",
  "Sua revisão antes da finalização",
  "Entrega da confirmação do formulário",
];

const notIncluded = [
  "Taxa consular do visto",
  "Agendamento da entrevista",
  "Preparação para a entrevista",
];

export default function Pricing() {
  return (
    <section id="preco" className="px-5 py-24 md:px-8 md:py-40">
      <SectionViewTracker onView={onView} />

      <div className="grid gap-16 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
        <div>
          <h2 className="text-xl font-medium text-navy md:text-2xl">
            Preenchimento do DS-160
          </h2>
          <p className="mt-5 whitespace-nowrap text-[clamp(3.9rem,11.2vw,11rem)] font-medium leading-[0.92] tracking-[-0.06em] text-navy">
            {siteConfig.price.replace(",00", "")}
          </p>
          <p className="mt-6 text-lg text-muted">
            Por formulário, em pagamento único.
          </p>
          <WhatsAppLink
            location="pricing"
            messageKey="pricing"
            className="mt-9 w-full sm:w-auto"
          >
            Quero preencher meu DS-160
          </WhatsAppLink>
          <p className="mt-9 max-w-[30rem] text-base leading-relaxed text-muted">
            Vai viajar em família? Cada pessoa precisa do próprio DS-160,
            inclusive crianças.{" "}
            <WhatsAppLink
              location="family"
              messageKey="family"
              variant="ghost"
              ctaName="Consultar condições para família"
            >
              Consulte as condições para família
            </WhatsAppLink>
          </p>
        </div>

        <div id="incluso" className="lg:pt-2">
          <h3 className="text-xl font-medium text-navy md:text-2xl">
            Está incluso
          </h3>
          <ul className="mt-5">
            {included.map((item) => (
              <li
                key={item}
                className="flex items-start gap-4 border-t border-border py-3.5 text-lg leading-snug"
              >
                <Check
                  size={20}
                  strokeWidth={2}
                  className="mt-0.5 shrink-0 text-blue"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>

          <h3 className="mt-12 text-xl font-medium text-navy md:text-2xl">
            Não está incluso
          </h3>
          <ul className="mt-5">
            {notIncluded.map((item) => (
              <li
                key={item}
                className="flex items-start gap-4 border-t border-border py-3.5 text-lg leading-snug text-muted"
              >
                <Minus
                  size={20}
                  strokeWidth={2}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
