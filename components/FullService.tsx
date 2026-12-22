import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppButton";

export default function FullService() {
  return (
    <section
      id="assessoria"
      className="grid gap-10 overflow-hidden py-24 md:grid-cols-[35vw_1fr] md:gap-0 md:py-[11vw]"
    >
      <h2 className="t-media sobe text-balance px-[var(--margem)] md:pr-[2vw]">
        Quer companhia além do formulário?
      </h2>

      {/* O cartão fica fora do recorte da foto, para não ser cortado. */}
      <div className="relative">
        <div className="janela-sangrada deriva ml-[var(--margem)] h-[128vw] md:ml-0 md:h-[41vw]">
          <Image
            src="/images/big-sur.jpg"
            alt="Costa de Big Sur, na Califórnia, vista do alto"
            fill
            quality={88}
            sizes="(min-width: 768px) 65vw, 190vw"
            className="object-cover object-[35%_50%] md:object-center"
          />
        </div>
        <div className="vidro !absolute bottom-8 left-[var(--margem)] right-[14vw] rounded-[1.75rem] p-6 md:bottom-[var(--margem)] md:left-auto md:right-[var(--margem)] md:w-[min(25rem,38vw)] md:rounded-[2rem] lg:p-7">
          <p className="t-corpo">
            A assessoria completa é para quem precisa de acompanhamento em
            outras etapas do pedido de visto.
          </p>
          <WhatsAppLink
            location="assessoria"
            messageKey="advisory"
            variant="ghost"
            className="mt-4 inline-block"
          >
            Conhecer a assessoria completa
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
