import { WhatsAppLink } from "./WhatsAppButton";

export default function FullService() {
  return (
    <section className="px-5 md:px-8">
      <div className="flex flex-col gap-6 rounded-[2rem] bg-fog p-7 md:flex-row md:items-center md:justify-between md:p-10">
        <div>
          <h2 className="text-2xl font-medium tracking-[-0.025em] text-navy">
            Quer ajuda no processo inteiro?
          </h2>
          <p className="mt-2 max-w-[38rem] text-base leading-relaxed text-muted">
            A assessoria completa acompanha você em todas as etapas do pedido
            de visto, além do formulário.
          </p>
        </div>
        <WhatsAppLink
          location="assessoria"
          messageKey="advisory"
          variant="ghost"
          className="shrink-0 self-start md:self-center"
        >
          Conhecer a assessoria completa
        </WhatsAppLink>
      </div>
    </section>
  );
}
