import { Languages, ListChecks, HelpCircle, ShieldAlert } from "lucide-react";
import { WhatsAppLink } from "./WhatsAppButton";
import Reveal from "./Reveal";

const painPoints = [
  { icon: Languages, label: "Formulário em inglês" },
  { icon: ListChecks, label: "Muitas informações para reunir" },
  { icon: HelpCircle, label: "Dúvidas durante o preenchimento" },
  { icon: ShieldAlert, label: "Medo de preencher algo incorretamente" },
];

export default function Problem() {
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              Não quer passar horas preenchendo um formulário em inglês?
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-ink/75">
              O DS-160 reúne muitas informações pessoais, profissionais,
              familiares e relacionadas a viagens. Para quem não está
              acostumado com esse tipo de formulário, o preenchimento pode
              ser cansativo e gerar dúvidas.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-12">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {painPoints.map(({ icon: Icon, label }) => (
              <li key={label} className="group flex flex-col items-start gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface border border-border text-navy transition-transform duration-200 group-hover:scale-105 group-hover:border-navy/30">
                  <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="text-[13.5px] leading-snug text-ink/75">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-10">
          <p className="max-w-2xl text-[15px] leading-relaxed text-ink/80">
            Por isso criamos um serviço específico para quem quer ajuda
            com o preenchimento — sem precisar contratar uma assessoria
            completa.
          </p>
          <div className="mt-6">
            <WhatsAppLink location="problem" messageKey="default" variant="secondary">
              Quero deixar o DS-160 com vocês
            </WhatsAppLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
