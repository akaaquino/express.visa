import Image from "next/image";
import { trustProfile } from "@/config/site";

export default function Trust() {
  return (
    <section id="quem-atende" className="px-5 py-24 md:px-8 md:py-40">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-8">
        <div className="janela mx-auto w-full max-w-[19rem] md:max-w-[29rem]">
          <Image
            src={trustProfile.photo}
            alt={`${trustProfile.name} em uma estação de metrô`}
            fill
            sizes="(min-width: 768px) 464px, 304px"
            className="object-cover object-[52%_50%]"
          />
        </div>

        <div className="max-w-[36rem]">
          <h2 className="text-balance text-4xl font-medium leading-[1.05] tracking-[-0.035em] text-navy md:text-6xl">
            Anna Clara está por trás do seu atendimento
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-ink/85">
            {trustProfile.bio}
          </p>
          <p className="mt-8 text-lg font-medium text-navy">
            {trustProfile.name}
          </p>
          <p className="mt-1 text-base text-muted">{trustProfile.role}</p>
          <a
            href={trustProfile.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block font-medium text-navy underline decoration-navy/35 decoration-1 underline-offset-[6px] hover:decoration-navy"
          >
            {trustProfile.instagramHandle} no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
