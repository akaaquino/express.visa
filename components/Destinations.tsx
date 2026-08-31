import { destinations } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";
import Reveal from "./Reveal";

const accents = ["bg-navy", "bg-blue", "bg-red"];

export default function Destinations() {
  return (
    <section className="border-t border-border py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-xl font-semibold tracking-tight text-navy sm:text-2xl">
              Também atendemos outros destinos.
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-ink/70">
              Além do DS-160 para os Estados Unidos — nosso serviço
              principal — também cuidamos do preenchimento de formulários
              para Canadá e México.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <ul className="grid gap-5 sm:grid-cols-3">
            {destinations.map((destination, index) => (
              <li
                key={destination.id}
                className="group flex flex-col rounded-2xl border border-border bg-surface p-7 transition-shadow duration-200 hover:shadow-[0_8px_28px_-12px_rgba(14,31,60,0.18)]"
              >
                <span
                  className={`h-1 w-9 rounded-full ${accents[index % accents.length]}`}
                  aria-hidden="true"
                />
                <h3 className="mt-5 font-display text-lg font-semibold text-navy">
                  {destination.country}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-blue">
                  {destination.form}
                </p>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted">
                  {destination.description}
                </p>
                <div className="mt-6">
                  <WhatsAppLink
                    location={`destination_${destination.id}`}
                    messageKey={destination.id}
                    variant="ghost"
                  >
                    Consultar valores
                  </WhatsAppLink>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
