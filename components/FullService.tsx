import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppButton";

export default function FullService() {
  return (
    <section
      id="assessoria"
      className="grid gap-10 overflow-hidden py-24 md:grid-cols-[35vw_1fr] md:gap-0 md:py-[11vw]"
    >
      <div className="order-2 flex flex-col justify-between gap-8 px-[var(--margem)] md:order-1 md:pr-[2vw]">
        <h2 className="t-media sobe text-balance">
          Quer companhia além do formulário?
        </h2>
        <div>
          <p className="t-corpo max-w-[24rem]">
            A assessoria completa é para quem precisa de acompanhamento em
            outras etapas do pedido de visto.
          </p>
          <WhatsAppLink
            location="assessoria"
            messageKey="advisory"
            variant="ghost"
            className="mt-6 inline-block whitespace-nowrap"
          >
            Conhecer a assessoria completa
          </WhatsAppLink>
        </div>
      </div>
      <div className="janela-sangrada deriva order-1 ml-[var(--margem)] h-[62vw] md:order-2 md:ml-0 md:h-[41vw]">
        <Image
          src="/images/big-sur.jpg"
          alt="Costa de Big Sur, na Califórnia, vista do alto"
          fill
          quality={88}
          sizes="(min-width: 768px) 65vw, 95vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
