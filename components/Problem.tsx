// Campos reais do DS-160. Ao passar pelo meio da tela, cada um troca de
// idioma: é o serviço da VISTOGO, mostrado em vez de explicado.
const campos = [
  ["Full Name in Native Alphabet", "Nome completo no seu idioma"],
  ["Purpose of Trip to the U.S.", "Motivo da viagem aos EUA"],
  ["Intended Date of Arrival", "Data prevista de chegada"],
  ["Persons Traveling with You", "Quem viaja com você"],
  ["Previous U.S. Travel", "Viagens anteriores aos EUA"],
  ["Father's Surnames", "Sobrenomes do pai"],
  ["Primary Occupation", "Ocupação principal"],
  ["Monthly Income", "Renda mensal"],
];

export default function Problem() {
  return (
    <section className="escuro bg-ink px-[var(--margem)] py-24 text-bg md:py-[13vw]">
      <h2 className="t-grande sobe max-w-[13em]">
        O DS-160 é longo, está em inglês e faz muitas perguntas.
      </h2>

      <div className="mt-20 md:ml-[33vw] md:mt-[11vw]">
        <ul className="campos">
          {campos.map(([en, pt]) => (
            <li key={en} className="campo">
              <span lang="en">{en}</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="t-corpo sobe mt-20 grid gap-6 md:mt-[9vw] md:grid-cols-[1fr_1fr] md:gap-[var(--margem)] md:pl-[33vw]">
        <p>
          São dados pessoais, profissionais, familiares e da viagem. Dá para
          preencher por conta própria.
        </p>
        <p className="text-bg/70">
          Se você prefere não ficar em dúvida a cada campo, nós fazemos essa
          parte com você, em português.
        </p>
      </div>
    </section>
  );
}
