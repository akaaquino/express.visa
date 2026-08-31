import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Política de Privacidade | ${siteConfig.companyName}`,
  robots: { index: true, follow: true },
};

export default function PrivacidadePage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-navy">
          Política de Privacidade
        </h1>
        <p className="mt-3 text-[13px] text-muted">
          Última atualização: [DATA]
        </p>

        <div className="mt-10 space-y-9 text-[14.5px] leading-relaxed text-ink/85">
          <section>
            <h2 className="font-display text-lg font-semibold text-navy">
              1. Quem somos
            </h2>
            <p className="mt-3">
              Esta política se aplica ao site {siteConfig.siteUrl}, operado
              por {siteConfig.companyName} ([RAZÃO SOCIAL], CNPJ
              [CNPJ], com sede em [ENDEREÇO COMPLETO]). Para dúvidas sobre
              esta política ou sobre o tratamento dos seus dados, entre em
              contato pelo e-mail [E-MAIL DO ENCARREGADO DE DADOS/DPO] ou
              pelo WhatsApp disponível no site.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-navy">
              2. Quais dados coletamos
            </h2>
            <p className="mt-3">
              Ao navegar neste site, podemos coletar automaticamente dados
              de uso e navegação (como páginas visitadas, tempo de
              permanência, dispositivo e origem do acesso, incluindo
              parâmetros de campanha como utm_source e utm_medium) através
              de ferramentas de análise (Google Analytics) e de anúncios
              (Google Ads, Meta Ads), quando você consente com o uso de
              cookies de análise e marketing.
            </p>
            <p className="mt-3">
              O site não coleta diretamente dados pessoais sensíveis (como
              informações de passaporte, CPF ou histórico de viagens). Esses
              dados são fornecidos posteriormente, durante o atendimento
              pelo WhatsApp e através de um questionário próprio, fora
              desta página.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-navy">
              3. Finalidade do tratamento
            </h2>
            <p className="mt-3">
              Utilizamos os dados coletados no site para: (i) entender o
              desempenho da página e melhorar a experiência de navegação;
              (ii) medir a eficácia de campanhas de anúncios (Google Ads e
              Meta Ads); e (iii) identificar, quando você entra em contato
              pelo WhatsApp, de qual campanha ou canal você veio, para fins
              de atendimento e otimização de anúncios.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-navy">
              4. Armazenamento
            </h2>
            <p className="mt-3">
              Dados de navegação capturados por cookies de análise e
              marketing são armazenados pelos próprios provedores (Google,
              Meta) conforme as políticas de retenção de cada serviço.
              Parâmetros de campanha (UTM) capturados durante a sua visita
              são mantidos apenas durante a sessão de navegação, no seu
              próprio navegador.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-navy">
              5. Compartilhamento
            </h2>
            <p className="mt-3">
              Compartilhamos dados de navegação com os seguintes
              provedores, na medida do necessário para as finalidades
              acima: Google (Google Analytics e Google Ads) e Meta (Meta
              Ads/Meta Pixel). Não vendemos dados pessoais a terceiros.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-navy">
              6. Seus direitos
            </h2>
            <p className="mt-3">
              Nos termos da Lei Geral de Proteção de Dados (Lei nº
              13.709/2018), você tem direito a confirmar a existência de
              tratamento, acessar, corrigir, anonimizar, bloquear ou
              eliminar dados desnecessários, solicitar a portabilidade,
              revogar o consentimento e obter informações sobre o
              compartilhamento de dados. Para exercer esses direitos, entre
              em contato pelo e-mail [E-MAIL DO ENCARREGADO DE DADOS/DPO].
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-navy">
              7. Cookies
            </h2>
            <p className="mt-3">
              Utilizamos um banner de consentimento para cookies de análise
              e marketing. Você pode aceitar ou recusar esses cookies a
              qualquer momento; recusar não impede o uso do site nem o
              contato pelo WhatsApp.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
