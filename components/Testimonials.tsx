import Reveal from "./Reveal";

// ---------------------------------------------------------------------------
// Nenhum depoimento é inventado aqui. Assim que houver depoimentos reais
// de clientes, substitua os itens abaixo — nome, cidade/UF e texto.
// ---------------------------------------------------------------------------
const placeholders = [1, 2, 3];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            O que dizem os clientes
          </h2>
          <p className="mt-3 text-[13.5px] text-muted">
            Espaço reservado para depoimentos reais. Assim que os
            tivermos, os placeholders abaixo serão substituídos.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <ul className="grid gap-6 md:grid-cols-3">
            {placeholders.map((i) => (
              <li
                key={i}
                className="rounded-2xl border border-dashed border-border bg-surface p-6"
              >
                <p className="text-[14px] italic leading-relaxed text-ink/60">
                  [INSERIR DEPOIMENTO REAL]
                </p>
                <p className="mt-5 text-[13.5px] font-medium text-ink/60">
                  [Nome do cliente]
                </p>
                <p className="text-[12.5px] text-muted">[Cidade/UF]</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
