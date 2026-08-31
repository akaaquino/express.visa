import { X, Check } from "lucide-react";
import Reveal from "./Reveal";

const rows = [
  {
    alone: "Pesquisar como preencher",
    withTeam: "Questionário organizado",
  },
  {
    alone: "Formulário em inglês",
    withTeam: "Atendimento em português",
  },
  {
    alone: "Resolver dúvidas sozinho",
    withTeam: "Orientação na coleta das informações",
  },
  {
    alone: "Preencher campo por campo",
    withTeam: "Nossa equipe realiza o preenchimento",
  },
  {
    alone: "Conferir tudo sozinho",
    withTeam: "Você revisa antes da finalização",
  },
];

export default function Comparison() {
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              Você pode fazer sozinho. Ou deixar com a gente.
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-ink/70">
              Não há nada de errado em preencher por conta própria — só
              existe uma alternativa mais confortável, se você preferir.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="grid grid-cols-2 border-b border-border bg-bg/60">
              <div className="px-5 py-4 text-[13px] font-medium text-muted sm:px-6">
                Sozinho
              </div>
              <div className="border-l border-border px-5 py-4 text-[13px] font-medium text-navy sm:px-6">
                Com a nossa equipe
              </div>
            </div>
            {rows.map((row) => (
              <div
                key={row.alone}
                className="grid grid-cols-2 border-b border-border last:border-b-0"
              >
                <div className="flex items-start gap-2.5 px-5 py-4 text-[13.5px] leading-snug text-ink/65 sm:px-6">
                  <X size={15} strokeWidth={2} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                  {row.alone}
                </div>
                <div className="flex items-start gap-2.5 border-l border-border px-5 py-4 text-[13.5px] leading-snug text-ink/85 sm:px-6">
                  <Check size={15} strokeWidth={2.2} className="mt-0.5 shrink-0 text-blue" aria-hidden="true" />
                  {row.withTeam}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
