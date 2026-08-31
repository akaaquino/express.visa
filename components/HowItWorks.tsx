import { WhatsAppLink } from "./WhatsAppButton";
import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Contrate.",
    description: "Escolha o serviço e fale com a gente pelo WhatsApp.",
  },
  {
    number: "02",
    title: "Responda.",
    description: "Receba nosso questionário, organizado e em português.",
  },
  {
    number: "03",
    title: "Envie.",
    description: "Forneça as informações necessárias, no seu tempo.",
  },
  {
    number: "04",
    title: "Nós preenchemos.",
    description: "Nossa equipe realiza o preenchimento do DS-160.",
  },
  {
    number: "05",
    title: "Você revisa.",
    description: "Nada é finalizado sem a sua conferência.",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Simples do começo ao fim.
          </h2>
        </Reveal>

        <Reveal className="mt-14">
          <ol className="grid gap-x-8 gap-y-10 md:grid-cols-5">
            {steps.map((step) => (
              <li key={step.number} className="relative pl-0">
                <div className="flex items-center gap-3 md:block">
                  <span className="font-display text-sm font-semibold text-blue">
                    {step.number}
                  </span>
                  <span
                    className="hidden h-px flex-1 bg-border md:mt-3 md:block"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 text-[15px] font-medium leading-snug text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-12">
          <WhatsAppLink location="how_it_works" messageKey="default">
            Quero começar
          </WhatsAppLink>
        </Reveal>
      </div>
    </section>
  );
}
