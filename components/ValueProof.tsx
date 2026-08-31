import { Clock3, ShieldCheck, Heart, MessageCircleHeart } from "lucide-react";
import Reveal from "./Reveal";

const reasons = [
  {
    icon: Clock3,
    title: "Economize seu tempo",
    description:
      "Nada de passar horas tentando entender cada campo. Você envia as informações e nós cuidamos do resto.",
  },
  {
    icon: ShieldCheck,
    title: "Evite erros de preenchimento",
    description:
      "Organizamos e conferimos as informações que você fornecer antes de finalizar o formulário.",
  },
  {
    icon: Heart,
    title: "Mais tranquilidade",
    description:
      "Um processo claro, sem termos técnicos, para você não ficar na dúvida em nenhuma etapa.",
  },
  {
    icon: MessageCircleHeart,
    title: "Atendimento humano",
    description:
      "Tudo em português, com alguém disponível para responder suas dúvidas durante o processo.",
  },
];

export default function ValueProof() {
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Por que contratar alguém para preencher seu DS-160?
          </h2>
        </Reveal>

        <Reveal className="mt-12">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ icon: Icon, title, description }) => (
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
      </div>
    </section>
  );
}
