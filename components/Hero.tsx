import Image from "next/image";
import { siteConfig, heroVariants, activeHeroVariant } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";

const variant = heroVariants[activeHeroVariant];

function Linhas() {
  return variant.lines.map((line) => <span key={line}>{line} </span>);
}

export default function Hero() {
  return (
    <section id="top" className="abertura">
      <div className="abertura-palco">
        <h1 className="abertura-titulo">
          <Linhas />
        </h1>

        {/* Mesma composição, recortada pela janela: foto e texto branco. */}
        <div className="abertura-camada abertura-janela">
          <div className="abertura-foto">
            <Image
              src="/images/manhattan.jpg"
              alt="Vista aérea dos prédios de Manhattan, em Nova York"
              fill
              quality={88}
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover object-[50%_40%]"
            />
          </div>
          <p className="abertura-titulo" aria-hidden="true">
            <Linhas />
          </p>
        </div>
      </div>

      <div className="abertura-apoio flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="t-corpo max-w-[27rem] lg:max-w-[29rem] lg:text-balance">{variant.subheadline}</p>
          <p className="mt-4 text-lg font-medium lg:hidden">
            {siteConfig.price} por formulário
          </p>
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7 lg:mt-7">
            <WhatsAppLink location="hero">{variant.cta}</WhatsAppLink>
            <a href="#sobre" className="elo self-center">
              Conhecer a {siteConfig.brandName}
            </a>
          </div>
        </div>
        <p className="hidden text-right leading-tight lg:block">
          <span className="block text-[clamp(1.4rem,1.9vw,2.2rem)] font-medium tracking-[-0.03em]">
            {siteConfig.price}
          </span>
          <span className="text-muted">por formulário</span>
        </p>
      </div>
    </section>
  );
}
