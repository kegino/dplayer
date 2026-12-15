import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ALL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Perguntas Frequentes (FAQ) — Dplayer IPTV 4K e Código 98653";
const DESCRIPTION =
  "Tire todas as suas dúvidas sobre o Dplayer: como usar o código 98653, aparelhos compatíveis, internet para 4K H265, planos, EPG, controle parental e suporte.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: ALL_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
            <span className="h-3 w-1 bg-[#1D4ED8]" aria-hidden="true" />
            <span>CENTRAL DE AJUDA // DPLAYER</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F1F5F9] sm:text-5xl">
            Perguntas frequentes sobre o <span className="gradient-text">Dplayer</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Respostas diretas sobre instalação com o código 98653, estabilidade em 4K, compatibilidade
            com Smart TVs, pagamento seguro e suporte técnico.
          </p>
        </div>

        <div className="mt-10 max-w-4xl">
          <FaqAccordion items={ALL_FAQ} />
        </div>

        <div className="mt-12 max-w-4xl rounded-md border border-blue-500/35 bg-[#141B24] p-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F1F5F9]">
              Ainda ficou alguma dúvida técnica?
            </h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Fale agora com nosso time humano no WhatsApp e resolva em minutos.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <WhatsAppButton
              keyword="Dúvida Técnica FAQ Dplayer"
              label="Falar no WhatsApp"
              variant="whatsapp"
              size="md"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura FAQ Dplayer"
              label="Assinar Agora"
              variant="primary"
              size="md"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
