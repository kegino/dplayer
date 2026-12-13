import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Zap, Clock, CheckCircle2 } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { DPLAYER_CODE } from "@/lib/whatsapp";

const TITLE = "Planos Dplayer — Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280";
const DESCRIPTION =
  "Confira todos os planos Dplayer IPTV 4K com mais de 35.000 canais, filmes, séries, futebol e engine H265. Ativação pelo código 98653 em menos de 5 minutos.";

const GUARANTEES = [
  {
    icon: Zap,
    title: "Mesma grade em todos os ciclos",
    desc: "Do plano Mensal ao Anual, você recebe 35.000+ canais, biblioteca VOD 4K, EPG completo e servidores H265.",
  },
  {
    icon: Clock,
    title: "Liberação em menos de 5 minutos",
    desc: "Checkout imediato via Pix, cartão ou boleto com ativação assistida pelo WhatsApp e código 98653.",
  },
  {
    icon: ShieldCheck,
    title: "Sem fidelidade ou cobrança oculta",
    desc: "Você renova quando quiser mantendo seus canais favoritos, categorias ocultas e senha de controle parental.",
  },
];

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Planos Dplayer IPTV 4K",
          brand: { "@type": "Brand", name: "Dplayer" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "7130",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `Dplayer ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pb-16">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
            <span className="h-3 w-1 bg-[#3B82F6]" aria-hidden="true" />
            <span>TABELA DE PLANOS // DPLAYER</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F1F5F9] sm:text-5xl">
            Planos Dplayer IPTV <span className="gradient-text">transparentes e completos</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Compare os ciclos Mensal (R$35), Trimestral (R$90), Semestral (R$170) e Anual (R$280).
            Todos incluem catálogo completo de 35.000+ canais, filmes, séries em 4K/Full HD/H265 e
            ativação rápida com o código <strong className="font-mono text-[#F1F5F9]">{DPLAYER_CODE}</strong>.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {GUARANTEES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-md border border-blue-500/20 border-l-2 border-l-[#3B82F6] bg-[#141B24] p-6"
            >
              <Icon className="size-5 text-[#60A5FA]" aria-hidden="true" />
              <h2 className="mt-3 font-display text-lg font-bold text-[#F1F5F9]">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-md border border-blue-500/35 bg-[#141B24] p-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <SectionHeading
              eyebrow="QUER VALIDAR ANTES?"
              title="Solicite seu teste grátis no WhatsApp"
              description="Receba acesso temporário para testar na sua Smart TV, TV Box, Fire Stick ou celular sem compromisso."
            />
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-[#94A3B8]">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#22C55E]" /> Sem cartão de crédito
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#22C55E]" /> Código {DPLAYER_CODE}
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#22C55E]" /> Suporte humano diário
              </li>
            </ul>
          </div>
          <div className="shrink-0">
            <WhatsAppButton
              keyword="Teste Grátis Planos Dplayer"
              label="Pedir Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
