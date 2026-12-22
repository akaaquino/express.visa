"use client";

import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";
import SectionViewTracker from "./SectionViewTracker";
import { analytics } from "@/lib/analytics";

const onView = () => analytics.viewPricing();

const included = [
  "Preenchimento do formulário em inglês",
  "Questionário e atendimento em português",
  "Orientação durante a coleta das informações",
  "Conferência das respostas",
  "Sua revisão antes da finalização",
  "Entrega da confirmação do formulário",
];

const notIncluded = [
  "Taxa consular",
  "Agendamento da entrevista",
  "Preparação para a entrevista",
];

export default function Pricing() {
  return (
    <section
      id="preco"
      className="bg-fog px-[var(--margem)] py-24 md:py-[9vw]"
    >
      <SectionViewTracker onView={onView} />

      <div className="grid gap-y-16 md:grid-cols-[50vw_1fr]">
        <div className="flex flex-col justify-between gap-14">
          <h2 className="t-media sobe">Preenchimento do DS-160</h2>
          <div>
            <p className="whitespace-nowrap text-[clamp(4.4rem,11.4vw,14.5rem)] md:text-[11.4vw] font-[350] leading-[0.85] tracking-[-0.065em]">
              {siteConfig.price.replace(",00", "")}
            </p>
            <p className="t-corpo mt-7 text-muted">
              Por formulário, em pagamento único.
            </p>
            <WhatsAppLink
              location="pricing"
              messageKey="pricing"
              className="mt-8 w-full sm:w-auto"
            >
              Quero preencher meu DS-160
            </WhatsAppLink>
          </div>
        </div>

        <div id="incluso">
          <h3 className="text-muted">Inclui</h3>
          <ul className="mt-4 text-[clamp(1.3rem,1.75vw,2.1rem)] font-[450] leading-[1.2] tracking-[-0.025em]">
            {included.map((item) => (
              <li key={item} className="py-[0.42em]">
                {item}
              </li>
            ))}
          </ul>

          <h3 className="mt-12 text-muted md:mt-[4vw]">Não inclui</h3>
          <ul className="t-corpo mt-3">
            {notIncluded.map((item) => (
              <li key={item} className="py-1">
                {item}
              </li>
            ))}
          </ul>

          <p className="t-corpo mt-12 max-w-[27rem] md:mt-[4vw]">
            Famílias têm condições especiais para mais de um formulário.
          </p>
          <WhatsAppLink
            location="family"
            messageKey="family"
            variant="small"
            ctaName="Consultar condições para família"
            className="mt-4"
          >
            Consultar condições
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
