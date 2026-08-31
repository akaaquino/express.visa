import { ShieldCheck, MessageCircle, FileCheck } from "lucide-react";
import { testimonials } from "@/config/site";
import Reveal from "./Reveal";

// ---------------------------------------------------------------------------
// Esta seção NUNCA exibe depoimentos fictícios ou placeholders com texto
// entre colchetes para o visitante. Enquanto `testimonials` (em
// config/site.ts) estiver vazio, mostramos um bloco de confiança neutro,
// sem números ou dados inventados. Assim que houver depoimentos reais,
// adicione-os ao array e esta seção passa a exibi-los automaticamente.
// ---------------------------------------------------------------------------

const fallbackPoints = [
  {
    icon: ShieldCheck,
    text: "Preenchimento conferido antes da finalização",
  },
  {
    icon: MessageCircle,
    text: "Atendimento direto pelo WhatsApp, em português",
  },
  {
    icon: FileCheck,
    text: "Você revisa tudo antes de qualquer envio",
  },
];

export default function Testimonials() {
  const hasRealTestimonials = testimonials.length > 0;

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {hasRealTestimonials ? (
          <>
            <Reveal>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                O que dizem os clientes
              </h2>
            </Reveal>

            <Reveal className="mt-10">
              <ul className="grid gap-6 md:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <li
                    key={testimonial.name}
                    className="rounded-2xl border border-border bg-surface p-6 transition-shadow duration-200 hover:shadow-[0_8px_24px_-14px_rgba(14,31,60,0.2)]"
                  >
                    <p className="text-[14px] italic leading-relaxed text-ink/75">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <p className="mt-5 text-[13.5px] font-medium text-ink">
                      {testimonial.name}
                    </p>
                    <p className="text-[12.5px] text-muted">
                      {testimonial.location}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </>
        ) : (
          <Reveal>
            <div className="rounded-2xl border border-border bg-surface p-8 text-center sm:p-10">
              <h2 className="font-display text-xl font-semibold tracking-tight text-navy sm:text-2xl">
                Atendimento profissional e transparente
              </h2>
              <ul className="mt-8 grid gap-6 sm:grid-cols-3">
                {fallbackPoints.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex flex-col items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/5 text-navy">
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="text-[13.5px] leading-snug text-ink/75">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
