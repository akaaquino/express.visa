import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Você contrata o serviço.",
    description: "Fala com a gente pelo WhatsApp e confirma o pedido.",
  },
  {
    number: "02",
    title: "Recebe nosso questionário.",
    description: "Um roteiro claro, organizado por assunto, em português.",
  },
  {
    number: "03",
    title: "Fornece suas informações.",
    description: "No seu tempo, sem pressa e sem termos técnicos.",
  },
  {
    number: "04",
    title: "Preenchemos o DS-160 e você revisa antes da finalização.",
    description: "Nada é enviado sem a sua conferência.",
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
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.number} className="relative pl-0">
                <div className="flex items-center gap-3 md:block">
                  <span className="font-display text-sm font-semibold text-blue">
                    {step.number}
                  </span>
                  {index < steps.length && (
                    <span
                      className="hidden h-px flex-1 bg-border md:mt-3 md:block"
                      aria-hidden="true"
                    />
                  )}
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
      </div>
    </section>
  );
}
