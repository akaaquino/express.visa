import Image from "next/image";
import { siteConfig, heroVariants, activeHeroVariant } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";

const variant = heroVariants[activeHeroVariant];

export default function Hero() {
  return (
    <section
      id="top"
      className="on-sky relative isolate flex min-h-svh flex-col justify-between overflow-hidden bg-navy px-5 pb-5 pt-24 text-white md:px-8 md:pb-7"
    >
      <Image
        src="/images/ceu-azul.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[60%_50%]"
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(14_31_60/0.72),rgb(14_31_60/0.12)_48%,transparent),linear-gradient(to_right,rgb(14_31_60/0.62),transparent_68%)]"
        aria-hidden="true"
      />

      <div className="flex flex-1 items-center justify-between gap-10 lg:pr-[4vw]">
        <div className="max-w-[43rem]">
          <h1 className="text-balance text-[2.6rem] font-medium leading-[1.03] tracking-[-0.04em] sm:text-6xl lg:text-[min(4.6rem,7.8svh)]">
            {variant.headline}
          </h1>
          <p className="mt-5 max-w-[31rem] text-lg leading-snug text-white/90 md:text-xl">
            {variant.subheadline}
          </p>
          <p className="mt-6 text-lg font-medium lg:hidden">
            {siteConfig.price} por formulário
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-5 lg:mt-7">
            <WhatsAppLink
              location="hero"
              variant="inverse"
              className="w-full sm:w-auto"
            >
              {variant.cta}
            </WhatsAppLink>
            <a
              href="#como-funciona"
              className="hidden font-medium underline decoration-white/50 decoration-1 underline-offset-[6px] hover:decoration-white sm:block"
            >
              Ver como funciona
            </a>
          </div>
        </div>

        <div className="janela-moldura hidden w-[min(25vw,35svh)] shrink-0 lg:block">
          <div className="janela">
            <Image
              src="/images/ceu-crepusculo.jpg"
              alt=""
              fill
              priority
              sizes="26vw"
              className="-z-10 object-cover object-[70%_50%]"
            />
            <div className="flex h-full flex-col items-center justify-center bg-navy/35 text-center">
              <p className="text-[clamp(2rem,3.1vw,3.4rem)] font-medium leading-none tracking-[-0.04em]">
                {siteConfig.price}
              </p>
              <p className="mt-3 text-[15px]">por formulário</p>
            </div>
            <span className="persiana" aria-hidden="true" />
          </div>
        </div>
      </div>

      <Image
        src="/logo-branca.svg"
        alt=""
        width={1376}
        height={224}
        priority
        unoptimized
        className="mt-10 h-auto lg:mt-8 w-full"
      />
    </section>
  );
}
