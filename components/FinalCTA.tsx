import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppButton";

export default function FinalCTA() {
  return (
    <section className="final escuro">
      <div className="final-quadro">
        <Image
          src="/images/estrada.jpg"
          alt=""
          fill
          quality={88}
          // Foto deitada em tela em pé: a altura é que define a largura usada.
          sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
          className="object-cover object-[46%_60%]"
        />
        <div className="absolute inset-0 bg-[#0b1119]/35" />
        <div className="final-texto relative flex w-full flex-col gap-9 px-[var(--margem)] pb-28 pt-28 md:gap-[3.2vw] md:pb-[3.5vw] md:pt-[max(7vw,7rem)]">
          <h2 className="t-monumental max-w-[9.6em] text-[clamp(2.9rem,7.3vw,9.6rem)]">
            Seu próximo destino começa com os primeiros passos.
          </h2>
          <div className="flex flex-col gap-7 md:flex-row md:items-center md:gap-10">
            <p className="t-corpo max-w-[21rem]">
              Mande uma mensagem e receba o questionário em português.
            </p>
            <WhatsAppLink location="final_cta" variant="inverse">
              Começar meu DS-160
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
