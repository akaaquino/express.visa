import { BadgeCheck, Users, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";

const items = [
  {
    icon: BadgeCheck,
    title: "Experiência",
    description:
      "Experiência com processos de solicitação de visto americano.",
  },
  {
    icon: Users,
    title: "Atendimento humano",
    description: "Fale com pessoas reais, em português, do início ao fim.",
  },
  {
    icon: ShieldCheck,
    title: "Transparência",
    description:
      "Preenchemos o formulário com base nas informações fornecidas por você, sem inventar ou alterar informações.",
  },
];

export default function Trust() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <h2 className="max-w-2xl font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Experiência para você não precisar fazer tudo sozinho.
          </h2>
        </Reveal>

        <Reveal className="mt-12">
          <ul className="grid gap-6 sm:grid-cols-3">
            {items.map(({ icon: Icon, title, description }) => (
              <li
                key={title}
                className="rounded-2xl border border-border bg-surface p-6 transition-shadow duration-200 hover:shadow-[0_8px_24px_-14px_rgba(14,31,60,0.2)]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/5 text-navy">
                  <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-[15px] font-medium text-ink">
                  {title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-8">
          <p className="text-[12.5px] text-muted">
            Em breve: número de clientes atendidos, avaliações verificadas
            e tempo de mercado.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
