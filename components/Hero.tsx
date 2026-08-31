import Image from "next/image";
import { siteConfig, heroVariants, activeHeroVariant } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";

const variant = heroVariants[activeHeroVariant];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-16 md:pt-14 md:pb-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(60%_60%_at_70%_10%,rgba(44,72,112,0.12),transparent)]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1.02fr_0.98fr] md:gap-2 md:px-8">
        <div className="animate-fade-up">
          <span
            className="block h-1 w-14 rounded-full bg-gradient-to-r from-navy via-blue to-red"
            aria-hidden="true"
          />

          <h1 className="mt-6 font-display text-[2.35rem] font-semibold leading-[1.12] tracking-tight text-navy sm:text-[2.75rem] md:text-[3.25rem]">
            {variant.headline}
          </h1>

          <p className="mt-4 max-w-md font-display text-xl font-semibold leading-snug text-blue">
            {variant.subheadline}
          </p>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/75">
            Um serviço profissional para quem precisa preencher o
            formulário do visto americano sem perder horas tentando fazer
            tudo sozinho.
          </p>

          <div className="mt-8 flex items-baseline gap-2">
            <span className="font-display text-4xl font-semibold tracking-tight text-navy">
              {siteConfig.price}
            </span>
            <span className="text-[14px] text-muted">por formulário</span>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppLink location="hero" messageKey="default">
              {variant.cta}
            </WhatsAppLink>
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center rounded-full border border-border bg-transparent px-6 py-3.5 text-[15px] font-medium text-ink transition-colors hover:border-navy/30"
            >
              Como funciona
            </a>
          </div>

          <p className="mt-6 text-[13px] text-muted">
            Atendimento em português &bull; Processo guiado &bull; Revisão
            antes da finalização
          </p>
        </div>

        <div className="relative flex min-h-[300px] items-center justify-center md:min-h-[500px] md:justify-end">
          <Image
            src="/images/hero-passport.png"
            alt="Passaporte brasileiro com visto americano"
            width={1536}
            height={1024}
            priority
            className="h-auto w-[min(108vw,560px)] max-w-none object-contain drop-shadow-[0_24px_28px_rgba(14,31,60,0.18)] md:w-[min(46vw,560px)] md:translate-x-2"
          />
        </div>
      </div>
    </section>
  );
}
