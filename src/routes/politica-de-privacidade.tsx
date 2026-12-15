import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Política de Privacidade — Dplayer";
const DESCRIPTION =
  "Saiba como o Dplayer coleta, utiliza e protege seus dados durante o atendimento, teste grátis e contratação de planos em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PrivacidadePage,
});

function PrivacidadePage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]} />
      </div>

      <article className="container-page pb-20">
        <div className="max-w-3xl space-y-6 text-[#94A3B8] leading-relaxed">
          <header>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
              DOCUMENTO LEGAL // LGPD
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
              Política de Privacidade — Dplayer
            </h1>
            <p className="mt-2 font-mono text-xs text-slate-400">Última atualização: março de 2026</p>
          </header>

          <section className="space-y-3 rounded-md border border-blue-500/20 bg-[#141B24] p-6">
            <h2 className="font-display text-xl font-bold text-[#F1F5F9]">1. Dados coletados</h2>
            <p className="text-sm sm:text-base">
              O Dplayer coleta apenas as informações estritamente necessárias para atendimento
              técnico, liberação de testes gratuitos e ativação de planos contratados, como nome,
              número de WhatsApp e tipo de aparelho utilizado para reprodução (Smart TV, TV Box,
              Fire Stick ou smartphone).
            </p>
          </section>

          <section className="space-y-3 rounded-md border border-blue-500/20 bg-[#141B24] p-6">
            <h2 className="font-display text-xl font-bold text-[#F1F5F9]">2. Finalidade de uso</h2>
            <p className="text-sm sm:text-base">
              Os dados são usados exclusivamente para envio das credenciais de acesso, suporte à
              configuração do código 98653, renovação de assinatura e avisos técnicos relevantes.
              Não vendemos, alugamos ou compartilhamos sua base de contato com terceiros para fins
              publicitários.
            </p>
          </section>

          <section className="space-y-3 rounded-md border border-blue-500/20 bg-[#141B24] p-6">
            <h2 className="font-display text-xl font-bold text-[#F1F5F9]">3. Segurança e pagamentos</h2>
            <p className="text-sm sm:text-base">
              Transações financeiras realizadas pelo link oficial de assinatura são processadas em
              ambiente criptografado por intermediadores homologados. O Dplayer não armazena dados
              completos de cartão de crédito em seus servidores.
            </p>
          </section>

          <section className="space-y-3 rounded-md border border-blue-500/20 bg-[#141B24] p-6">
            <h2 className="font-display text-xl font-bold text-[#F1F5F9]">4. Seus direitos</h2>
            <p className="text-sm sm:text-base">
              Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode
              solicitar a qualquer momento a confirmação, correção ou exclusão dos seus dados de
              atendimento entrando em contato pelo nosso WhatsApp oficial.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
