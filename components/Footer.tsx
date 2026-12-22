import Image from "next/image";
import Link from "next/link";
import { siteConfig, trustProfile } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppButton";
import CookiePreferences from "./CookiePreferences";

const item = "elo elo-oculto !font-normal";

export default function Footer() {
  return (
    <footer className="px-[var(--margem)] pb-28 pt-16 md:pb-10 md:pt-[6vw]">
      <div className="grid gap-12 md:grid-cols-[50vw_1fr_1fr] md:gap-x-0">
        <div className="max-w-[30rem] space-y-3 text-[0.9375rem] leading-relaxed text-muted">
          <p>
            A {siteConfig.brandName} é uma empresa privada, sem vínculo com o
            governo dos Estados Unidos. Cobramos pelo serviço de preenchimento.
            O DS-160 também pode ser preenchido por você, sem custo, no{" "}
            <a
              href={siteConfig.officialFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline decoration-1 underline-offset-4"
            >
              site oficial
            </a>
            .
          </p>
          <p>
            O serviço não garante a concessão do visto. A decisão é exclusiva
            das autoridades dos Estados Unidos.
          </p>
        </div>

        <nav aria-label="Seções" className="flex flex-col items-start gap-2.5">
          <Link href="/#preco" className={item}>Serviços</Link>
          <Link href="/#como-funciona" className={item}>Como funciona</Link>
          <Link href="/#sobre" className={item}>Sobre nós</Link>
          <Link href="/#duvidas" className={item}>Dúvidas frequentes</Link>
        </nav>

        <nav aria-label="Contato e informações legais" className="flex flex-col items-start gap-2.5">
          <WhatsAppLink location="footer" variant="plain" className={item}>
            WhatsApp
          </WhatsAppLink>
          <a
            href={siteConfig.instagramUrl || trustProfile.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={item}
          >
            Instagram
          </a>
          <a href={siteConfig.privacyPolicyUrl} className={item}>
            Política de Privacidade
          </a>
          <a href={siteConfig.termsUrl} className={item}>Termos de Uso</a>
          <CookiePreferences className={item} />
        </nav>
      </div>

      <Image
        src="/logo.svg"
        alt={siteConfig.brandName}
        width={1376}
        height={224}
        unoptimized
        className="mt-20 h-auto w-full md:mt-[8vw]"
      />
      <p className="mt-6 text-[0.9375rem] text-muted">
        © {new Date().getFullYear()} {siteConfig.brandName}
      </p>
    </footer>
  );
}
