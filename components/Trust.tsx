import Image from "next/image";
import { trustProfile } from "@/config/site";
import BotaoVidro from "./BotaoVidro";

export default function Trust() {
  return (
    <section id="sobre" className="px-[var(--margem)] pb-24 pt-10 md:pb-[12vw] md:pt-[2vw]">
      <h2 className="t-monumental text-[clamp(3.1rem,10.4vw,13.4rem)]">
        <span className="sobe block">Anna Clara</span>{" "}
        <span className="sobe block md:text-right">Crispim Caldas</span>
      </h2>

      <div className="mt-10 grid gap-10 md:-mt-[7vw] md:grid-cols-[50vw_1fr] md:gap-0">
        <div className="janela deriva aspect-[4/5] w-[78vw] max-w-[36rem] md:w-[33vw]">
          <Image
            src={trustProfile.photo}
            alt={`${trustProfile.name}, sorrindo, em uma plataforma de metrô`}
            fill
            quality={88}
            sizes="(min-width: 768px) 33vw, 78vw"
            className="object-cover object-[50%_30%]"
          />
        </div>

        <div className="max-w-[34rem] self-end md:pt-[12vw]">
          <p className="t-media text-balance">{trustProfile.role}.</p>
          <p className="t-corpo mt-7 text-muted">{trustProfile.bio}</p>
          <BotaoVidro
            href={trustProfile.instagramUrl}
            external
            className="botao-menor mt-7"
          >
            {`${trustProfile.instagramHandle} no Instagram`}
          </BotaoVidro>
        </div>
      </div>
    </section>
  );
}
