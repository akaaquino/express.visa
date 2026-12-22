import { testimonials } from "@/config/site";

// Só exibe depoimentos reais. Enquanto `testimonials` (config/site.ts)
// estiver vazio, a seção não aparece.
export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section className="px-5 pb-24 md:px-8 md:pb-40">
      <h2 className="text-4xl font-medium tracking-[-0.035em] text-navy md:text-6xl">
        O que dizem os clientes
      </h2>
      <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {testimonials.map((testimonial) => (
          <li key={testimonial.name} className="border-t border-border pt-6">
            <p className="text-xl leading-snug text-navy">
              &ldquo;{testimonial.quote}&rdquo;
            </p>
            <p className="mt-6 text-base font-medium">{testimonial.name}</p>
            <p className="text-base text-muted">{testimonial.location}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
