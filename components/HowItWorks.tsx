import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";

const steps = [
  {
    title: "Chame no WhatsApp",
    description: "Tire suas dúvidas e contrate o preenchimento.",
    who: "Você",
  },
  {
    title: "Responda ao questionário",
    description: "Perguntas em português, organizadas por assunto. No seu tempo.",
    who: "Você",
  },
  {
    title: "Preenchemos o DS-160",
    description: "Passamos suas respostas para o formulário, em inglês.",
    who: siteConfig.brandName,
  },
  {
    title: "Confira tudo",
    description: "Nada é finalizado sem a sua revisão.",
    who: "Você",
  },
  {
    title: "Receba a confirmação",
    description: "É o comprovante do DS-160, usado para agendar a entrevista.",
    who: siteConfig.brandName,
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-fog px-5 py-24 md:px-8 md:py-32">
      <h2 className="text-5xl font-medium tracking-[-0.045em] text-navy md:text-8xl">
        Como funciona
      </h2>

      <ol className="mt-14 md:mt-24">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="grid grid-cols-[3.25rem_1fr] items-baseline border-t border-navy/15 py-7 md:grid-cols-[1fr_2fr_2fr_7rem] md:gap-x-8 md:py-9"
          >
            <span className="text-4xl font-normal leading-none tracking-[-0.05em] text-navy/55 md:text-6xl">
              {i + 1}
            </span>
            <h3 className="text-2xl font-medium leading-tight tracking-[-0.025em] text-navy md:text-[2rem]">
              {step.title}
            </h3>
            <p className="col-start-2 mt-2 max-w-[26rem] text-base leading-relaxed text-muted md:col-start-auto md:mt-0 md:text-lg md:leading-snug">
              {step.description}
            </p>
            <p className="col-start-2 mt-4 md:col-start-auto md:mt-0 md:text-right">
              <span
                className={`inline-block rounded-full px-3.5 py-1.5 text-sm font-medium ${
                  step.who === siteConfig.brandName
                    ? "bg-navy text-white"
                    : "bg-white text-navy"
                }`}
              >
                <span className="sr-only">Quem faz: </span>
                {step.who}
              </span>
            </p>
          </li>
        ))}
      </ol>

      <WhatsAppLink location="how_it_works" className="mt-8 w-full sm:w-auto">
        Quero começar
      </WhatsAppLink>
    </section>
  );
}
