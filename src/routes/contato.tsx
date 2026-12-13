import { createFileRoute } from "@tanstack/react-router";
import { Clock, Headphones, MessageCircle, ShieldCheck } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL, DPLAYER_CODE } from "@/lib/whatsapp";

const TITLE = "Contato e Suporte Dplayer — Atendimento Humano no WhatsApp";
const DESCRIPTION =
  "Precisa de ajuda para ativar o código 98653, solicitar teste grátis ou renovar sua assinatura Dplayer? Fale diretamente com nossa equipe no WhatsApp.";

const SUPPORT_CHANNELS = [
  {
    icon: MessageCircle,
    title: "Suporte de Instalação e Código 98653",
    desc: "Orientação passo a passo para Smart TV Samsung, LG, Android TV, TV Box, Fire TV Stick e celulares.",
    keyword: "Suporte Instalação Dplayer 98653",
    label: "Chamar Suporte Técnico",
    variant: "whatsapp" as const,
  },
  {
    icon: Headphones,
    title: "Comercial, Testes e Renovações",
    desc: "Solicite teste grátis, adicione telas simultâneas ou renove seu plano Mensal, Trimestral, Semestral ou Anual.",
    keyword: "Comercial e Renovação Dplayer",
    label: "Falar com Atendimento",
    variant: "primary" as const,
  },
];

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
            <span className="h-3 w-1 bg-[#3B82F6]" aria-hidden="true" />
            <span>ATENDIMENTO // WHATSAPP OFICIAL</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F1F5F9] sm:text-5xl">
            Fale com a equipe técnica do <span className="gradient-text">Dplayer</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Atendimento humano todos os dias da semana para liberar testes grátis, auxiliar no uso
            do código <strong className="font-mono text-[#F1F5F9]">{DPLAYER_CODE}</strong> e manter
            seu streaming em 4K rodando liso.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SUPPORT_CHANNELS.map(({ icon: Icon, title, desc, keyword, label, variant }) => (
            <div
              key={title}
              className="rounded-md border border-blue-500/25 bg-[#141B24] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="grid size-11 place-items-center rounded-sm border border-blue-500/25 bg-[#0B0F14] text-[#60A5FA]">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-[#F1F5F9]">{title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">{desc}</p>
              </div>
              <div className="mt-6">
                <WhatsAppButton keyword={keyword} label={label} variant={variant} size="md" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 rounded-md border border-slate-800 bg-[#141B24]/70 p-6">
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 size-5 text-[#60A5FA] shrink-0" aria-hidden="true" />
            <div>
              <h3 className="font-display text-sm font-bold text-[#F1F5F9]">Horário de operação</h3>
              <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                Atendimento diário pelo WhatsApp com tempo médio de resposta e ativação inferior a 5 minutos.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 size-5 text-[#60A5FA] shrink-0" aria-hidden="true" />
            <div>
              <h3 className="font-display text-sm font-bold text-[#F1F5F9]">Assinatura imediata</h3>
              <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                Prefere contratar direto? Use nosso link oficial de checkout seguro para liberação expressa.
              </p>
              <div className="mt-3">
                <WhatsAppButton
                  href={CHECKOUT_URL}
                  keyword="Checkout Contato Dplayer"
                  label="Ir para Assinatura"
                  variant="secondary"
                  size="sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
