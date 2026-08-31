import { siteConfig } from "@/config/site";
import { getWhatsappUrl } from "@/lib/whatsapp";

function InstagramGlyph() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-border pb-28 pt-14 md:pb-14">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-[16px] font-semibold text-navy">
              {siteConfig.companyName}
            </p>
            <p className="mt-1.5 text-[13.5px] text-muted">
              {siteConfig.tagline}.
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap gap-x-8 gap-y-3 text-[13.5px] text-ink/70"
          >
            <a href={siteConfig.privacyPolicyUrl} className="hover:text-navy">
              Política de Privacidade
            </a>
            <a href={siteConfig.termsUrl} className="hover:text-navy">
              Termos de Uso
            </a>
            <a
              href={getWhatsappUrl("default")}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-navy"
            >
              WhatsApp
            </a>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-navy"
            >
              <InstagramGlyph />
              Instagram
            </a>
          </nav>
        </div>

        <p className="mt-12 max-w-2xl text-[12px] leading-relaxed text-muted">
          O serviço de preenchimento do DS-160 não garante a concessão do
          visto. A decisão sobre a concessão do visto é de responsabilidade
          exclusiva das autoridades competentes dos Estados Unidos. Para os
          demais destinos atendidos, aplica-se a mesma regra perante as
          autoridades de cada país.
        </p>

        <p className="mt-6 text-[12px] text-muted">
          © {new Date().getFullYear()} {siteConfig.companyName}. Todos os
          direitos reservados.
        </p>
      </div>
    </footer>
  );
}
