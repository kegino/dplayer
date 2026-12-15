import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — Dplayer";
const DESCRIPTION =
  "Leia os Termos de Uso do Dplayer referentes à contratação de planos, uso de telas simultâneas, suporte técnico e responsabilidades do usuário.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Termos de Uso", item: `${SITE_URL}/termos-de-uso` },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>

      <article className="container-page pb-20">
        <div className="max-w-3xl space-y-6 text-[#94A3B8] leading-relaxed">
          <header>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
              CONDIÇÕES GERAIS // DPLAYER
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
              Termos de Uso — Dplayer
            </h1>
            <p className="mt-2 font-mono text-xs text-slate-400">Última atualização: março de 2026</p>
          </header>

          <section className="space-y-3 rounded-md border border-blue-500/20 bg-[#141B24] p-6">
            <h2 className="font-display text-xl font-bold text-[#F1F5F9]">1. Aceitação dos termos</h2>
            <p className="text-sm sm:text-base">
              Ao navegar neste site, solicitar um teste gratuito ou contratar um dos planos do
              Dplayer, o usuário declara estar ciente e de acordo com as regras operacionais
              descritas nesta página.
            </p>
          </section>

          <section className="space-y-3 rounded-md border border-blue-500/20 bg-[#141B24] p-6">
            <h2 className="font-display text-xl font-bold text-[#F1F5F9]">
              2. Ciclos de assinatura e uso pessoal
            </h2>
            <p className="text-sm sm:text-base">
              Os planos Mensal (1 mês), Trimestral (3 meses), Semestral (6 meses) e Anual (12 meses)
              são de uso pessoal e intransferível, respeitando o número de conexões simultâneas
              contratadas. O compartilhamento não autorizado de credenciais pode resultar em
              bloqueio automático para proteção da conta.
            </p>
          </section>

          <section className="space-y-3 rounded-md border border-blue-500/20 bg-[#141B24] p-6">
            <h2 className="font-display text-xl font-bold text-[#F1F5F9]">
              3. Requisitos técnicos e teste prévio
            </h2>
            <p className="text-sm sm:text-base">
              Disponibilizamos teste gratuito justamente para que o usuário valide a compatibilidade
              do aparelho e a qualidade da sua conexão de internet (mínimo recomendado de 15 Mbps
              para Full HD e 25 Mbps para 4K H265) antes da contratação definitiva.
            </p>
          </section>

          <section className="space-y-3 rounded-md border border-blue-500/20 bg-[#141B24] p-6">
            <h2 className="font-display text-xl font-bold text-[#F1F5F9]">4. Suporte e atualizações</h2>
            <p className="text-sm sm:text-base">
              O suporte técnico atende diariamente pelo WhatsApp oficial para auxílio na instalação,
              código 98653, atualização de lista e ajustes de reprodução. A grade de canais e VOD
              recebe manutenções e acréscimos contínuos para preservar a estabilidade do serviço.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
