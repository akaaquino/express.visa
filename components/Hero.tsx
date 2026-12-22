import Image from "next/image";
import { siteConfig, heroVariants, activeHeroVariant } from "@/config/site";
import BotaoVidro from "./BotaoVidro";
import { WhatsAppLink } from "./WhatsAppButton";

const variant = heroVariants[activeHeroVariant];

export default function Hero() {
  return (
    <section id="top" className="abertura">
      <div className="abertura-palco">
        <h1 className="abertura-titulo">
          {variant.lines.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>

        <div className="abertura-janela">
          <div className="abertura-foto">
            <Image
              src="/images/manhattan.jpg"
              alt="Vista aérea dos prédios de Manhattan, em Nova York"
              fill
              priority
              quality={88}
              sizes="(min-width: 1024px) 45vw, 95vw"
              className="object-cover object-[50%_30%] lg:object-[50%_40%]"
            />
          </div>
        </div>

        <p className="abertura-preco vidro">
          <span className="block text-[clamp(1.5rem,2.1vw,2.5rem)] font-medium tracking-[-0.035em]">
            {siteConfig.price}
          </span>
          <span className="text-[0.9375rem] text-ink/75">por formulário</span>
        </p>
      </div>

      <div className="abertura-apoio">
        <p className="t-corpo max-w-[27rem] lg:max-w-[29rem] lg:text-balance">
          {variant.subheadline}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-7">
          <WhatsAppLink location="hero">{variant.cta}</WhatsAppLink>
          <BotaoVidro href="#sobre">Conhecer a VISTOGO</BotaoVidro>
        </div>
      </div>
    </section>
  );
}
