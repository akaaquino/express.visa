import Image from "next/image";

export default function Problem() {
  return (
    <section className="px-5 py-24 md:px-8 md:py-40">
      <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-8">
        <div className="janela w-36 md:w-52">
          <Image
            src="/images/ceu-dia.jpg"
            alt=""
            fill
            sizes="208px"
            className="object-cover"
          />
        </div>
        <div className="max-w-[56rem]">
          <h2 className="text-balance text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-navy md:text-5xl md:leading-[1.08]">
            O DS-160 é longo, está em inglês e pergunta sobre trabalho,
            família e viagens.
          </h2>
          <p className="mt-8 max-w-[36rem] text-lg leading-relaxed text-muted md:ml-auto md:mt-14">
            Dá para preencher por conta própria. Se você prefere não passar
            horas nisso nem ficar em dúvida a cada campo, a VISTOGO faz só essa
            parte, sem que você precise contratar uma assessoria completa.
          </p>
        </div>
      </div>
    </section>
  );
}
