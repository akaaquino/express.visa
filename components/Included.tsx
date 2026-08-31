import { Check } from "lucide-react";
import Reveal from "./Reveal";

const items = [
  "Preenchimento do DS-160",
  "Atendimento em português",
  "Organização das informações fornecidas",
  "Conferência do preenchimento",
  "Orientação durante a coleta das informações",
  "Entrega da confirmação do formulário",
];

export default function Included() {
  return (
    <section id="incluso" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            O que você recebe
          </h2>
        </Reveal>

        <Reveal className="mt-12">
          <ul className="grid gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-border bg-surface px-5 py-4 transition-shadow duration-200 hover:shadow-[0_8px_24px_-14px_rgba(14,31,60,0.2)]"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy/5 text-navy">
                  <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                </span>
                <span className="text-[14.5px] leading-snug text-ink/85">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-8 space-y-2">
          <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted">
            O serviço é exclusivamente para preenchimento do DS-160. Caso
            você precise de acompanhamento completo do processo, temos uma
            modalidade de assessoria completa.
          </p>
          <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted">
            Você continua responsável pela veracidade das informações
            fornecidas. Nós realizamos o preenchimento com base no que
            você nos enviar.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
