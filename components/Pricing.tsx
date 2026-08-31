"use client";

import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";
import Reveal from "./Reveal";
import SectionViewTracker from "./SectionViewTracker";
import { analytics } from "@/lib/analytics";

export default function Pricing() {
  return (
    <section id="preco" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionViewTracker onView={() => analytics.viewPricing()} />

        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-14 shadow-[0_24px_60px_-24px_rgba(14,31,60,0.22)] md:px-16 md:py-16">
            <span
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-navy via-blue to-red"
              aria-hidden="true"
            />

            <div className="mx-auto max-w-xl text-center">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                Só precisa do DS-160?
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-ink/70">
                Se você já decidiu solicitar seu visto e precisa apenas de
                ajuda com o formulário:
              </p>

              <p className="mt-6 font-display text-5xl font-semibold tracking-tight text-navy sm:text-6xl">
                {siteConfig.price}
              </p>
              <p className="mt-3 text-[14px] text-muted">
                Pagamento único por formulário.
              </p>

              <div className="mt-9 flex justify-center">
                <WhatsAppLink
                  location="pricing"
                  messageKey="pricing"
                  className="w-full sm:w-auto"
                >
                  Quero preencher meu DS-160
                </WhatsAppLink>
              </div>

              <p className="mt-6 text-[12.5px] text-muted">
                Não inclui assessoria completa, agendamento ou preparação
                para entrevista.
              </p>

              <div className="mt-10 border-t border-border pt-8">
                <p className="text-[14.5px] font-medium text-ink">
                  Vai viajar em família?
                </p>
                <p className="mt-1.5 text-[13.5px] text-muted">
                  Consulte condições especiais para o preenchimento de
                  múltiplos formulários.
                </p>
                <div className="mt-4">
                  <WhatsAppLink
                    location="family"
                    messageKey="family"
                    variant="ghost"
                  >
                    Consultar condições para família
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
