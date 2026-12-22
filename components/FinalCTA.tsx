import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppButton";

export default function FinalCTA() {
  return (
    <section className="on-sky relative isolate flex min-h-[40rem] items-center justify-center overflow-hidden bg-navy px-5 py-24 text-center text-white md:min-h-[54rem]">
      <Image
        src="/images/ceu-crepusculo.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-navy/30" aria-hidden="true" />

      <div className="janela-moldura w-full max-w-[23rem] md:max-w-[33rem]">
        <div className="janela">
          <Image
            src="/images/ceu-azul.jpg"
            alt=""
            fill
            sizes="(min-width: 768px) 528px, 368px"
            className="-z-20 object-cover object-[35%_50%]"
          />
          <div className="absolute inset-0 -z-10 bg-navy/60" aria-hidden="true" />
          <div className="flex h-full flex-col items-center justify-center px-7">
            <h2 className="text-balance text-4xl font-medium leading-[1.04] tracking-[-0.04em] md:text-6xl">
              Comece pelo formulário
            </h2>
            <p className="mt-5 max-w-[19rem] text-lg leading-snug text-white/90">
              Mande uma mensagem e receba o questionário em português.
            </p>
            <WhatsAppLink
              location="final_cta"
              variant="inverse"
              ctaName="Quero preencher meu DS-160"
              className="mt-8 !px-6"
            >
              Chamar no WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
