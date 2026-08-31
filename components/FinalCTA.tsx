import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";
import Reveal from "./Reveal";

export default function FinalCTA() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-navy-soft px-6 py-16 text-center md:px-16">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue/25 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-red/10 blur-3xl"
              aria-hidden="true"
            />

            <h2 className="relative font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Pronto para preencher seu DS-160?
            </h2>
            <p className="relative mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-white/70">
              Envie suas informações e deixe o preenchimento com quem já
              trabalha com processos de visto americano.
            </p>
            <p className="relative mt-6 font-display text-3xl font-semibold text-white">
              {siteConfig.price}{" "}
              <span className="text-[14px] font-normal text-white/60">
                por formulário
              </span>
            </p>
            <div className="relative mt-8 flex justify-center">
              <WhatsAppLink
                location="final_cta"
                messageKey="default"
                variant="inverse"
              >
                Quero preencher meu DS-160
              </WhatsAppLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
