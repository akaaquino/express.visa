import Image from "next/image";
import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";
import CookiePreferences from "./CookiePreferences";

export default function Footer() {
  return (
    <footer className="on-sky bg-navy px-5 pb-28 pt-14 text-white md:px-8 md:pb-10 md:pt-20">
      <div className="flex flex-col gap-12 md:flex-row md:justify-between">
        <Image
          src="/logo-branca.svg"
          alt={siteConfig.brandName}
          width={258}
          height={42}
          unoptimized
          className="h-9 w-auto self-start md:h-10"
        />

        <nav
          aria-label="Links do rodapé"
          className="flex flex-col gap-3 text-base md:flex-row md:items-baseline md:gap-8"
        >
          <WhatsAppLink
            location="footer"
            variant="plain"
            className="hover:underline"
          >
            WhatsApp
          </WhatsAppLink>
          {siteConfig.instagramUrl && (
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Instagram
            </a>
          )}
          <a href={siteConfig.privacyPolicyUrl} className="hover:underline">
            Política de Privacidade
          </a>
          <a href={siteConfig.termsUrl} className="hover:underline">
            Termos de Uso
          </a>
          <CookiePreferences />
        </nav>
      </div>

      <div className="mt-16 max-w-[46rem] space-y-3 text-sm leading-relaxed text-white/75">
        <p>
          A {siteConfig.brandName} é uma empresa privada, sem vínculo com o
          governo dos Estados Unidos. Cobramos pelo serviço de preenchimento. O
          DS-160 também pode ser preenchido diretamente por você, sem custo, no{" "}
          <a
            href={siteConfig.officialFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline underline-offset-4"
          >
            site oficial
          </a>
          .
        </p>
        <p>
          O preenchimento não garante a concessão do visto. A decisão é
          exclusiva das autoridades dos Estados Unidos.
        </p>
        <p className="pt-4">
          © {new Date().getFullYear()} {siteConfig.brandName}
        </p>
      </div>
    </footer>
  );
}
