import { Check } from "lucide-react";
import { WhatsAppLink } from "./WhatsAppButton";
import Reveal from "./Reveal";

const checklist = [
  "Já decidiu solicitar o visto americano.",
  "Precisa preencher o DS-160.",
  "Tem dificuldade com o idioma ou com os campos do formulário.",
  "Prefere contar com ajuda profissional.",
  "Não quer contratar uma assessoria completa.",
];

export default function Audience() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
          <Reveal>
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                Só precisa do DS-160?
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-ink/75">
                Se você já decidiu solicitar seu visto e precisa apenas de
                ajuda com o formulário, este serviço é para você.
              </p>

              <ul className="mt-8 space-y-4">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy/5 text-navy">
                      <Check size={12} strokeWidth={2.6} aria-hidden="true" />
                    </span>
                    <span className="text-[14.5px] leading-snug text-ink/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-2xl border border-border bg-surface p-8">
              <h3 className="font-display text-lg font-semibold text-navy">
                Precisa de acompanhamento completo?
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/85">
                Também oferecemos assessoria completa para quem precisa de
                orientação durante todo o processo.
              </p>
              <div className="mt-6">
                <WhatsAppLink
                  location="audience_advisory"
                  messageKey="advisory"
                  variant="secondary"
                >
                  Conhecer assessoria completa
                </WhatsAppLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
