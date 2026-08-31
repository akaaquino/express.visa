import { WhatsAppLink } from "./WhatsAppButton";
import Reveal from "./Reveal";

export default function FullService() {
  return (
    <section className="py-4 md:py-6">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-surface/60 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[15px] font-medium text-ink">
                Precisa de mais do que o preenchimento?
              </h2>
              <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-muted">
                Também oferecemos assessoria completa para quem precisa de
                acompanhamento durante o processo de solicitação do visto.
              </p>
            </div>
            <WhatsAppLink
              location="assessoria"
              messageKey="advisory"
              variant="ghost"
              className="shrink-0"
            >
              Conhecer a assessoria completa
            </WhatsAppLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
