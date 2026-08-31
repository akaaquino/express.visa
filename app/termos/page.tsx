import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Termos de Uso | ${siteConfig.companyName}`,
  robots: { index: true, follow: true },
};

export default function TermosPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-navy">
          Termos de Uso
        </h1>
        <p className="mt-3 text-[13px] text-muted">
          Última atualização: [DATA]
        </p>

        <div className="mt-10 space-y-9 text-[14.5px] leading-relaxed text-ink/85">
          <section>
            <h2 className="font-display text-lg font-semibold text-navy">
              1. Sobre o serviço
            </h2>
            <p className="mt-3">
              {siteConfig.companyName} ([RAZÃO SOCIAL], CNPJ [CNPJ]) presta
              o serviço de preenchimento do formulário DS-160 para
              solicitação de visto americano, mediante as informações
              fornecidas pelo cliente. O serviço é contratado através do
              WhatsApp disponível neste site.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-navy">
              2. Responsabilidade sobre as informações
            </h2>
            <p className="mt-3">
              O cliente é o único responsável pela veracidade, precisão e
              completude das informações fornecidas. O preenchimento do
              DS-160 é realizado exclusivamente com base nos dados
              enviados pelo cliente — não inventamos, alteramos ou
              validamos a veracidade dessas informações.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-navy">
              3. Nenhuma garantia de aprovação
            </h2>
            <p className="mt-3">
              O serviço contratado é limitado ao preenchimento do
              formulário DS-160. Nenhuma empresa pode garantir a aprovação
              de um visto. A decisão sobre a concessão do visto é de
              responsabilidade exclusiva das autoridades consulares dos
              Estados Unidos, e independe do serviço aqui prestado.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-navy">
              4. Escopo do serviço
            </h2>
            <p className="mt-3">
              O preenchimento do DS-160 não inclui agendamento de
              entrevista, pagamento de taxas consulares, orientação
              jurídica sobre o processo de imigração, nem acompanhamento
              durante a entrevista. Para esse tipo de suporte, oferecemos
              uma modalidade de assessoria completa à parte.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-navy">
              5. Pagamento
            </h2>
            <p className="mt-3">
              O valor vigente do serviço de preenchimento do DS-160 é de
              {" "}
              {siteConfig.price} por formulário, com pagamento único,
              conforme informado na página. Condições especiais para
              múltiplos formulários (ex: famílias) são combinadas
              diretamente pelo WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-navy">
              6. Contato
            </h2>
            <p className="mt-3">
              Dúvidas sobre estes termos podem ser enviadas pelo e-mail
              [E-MAIL DE CONTATO] ou pelo WhatsApp disponível neste site.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
