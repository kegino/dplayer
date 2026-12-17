import { createFileRoute } from "@tanstack/react-router";
import { Download, MessageSquare, Play, Tv, Smartphone, Monitor } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL, DPLAYER_CODE } from "@/lib/whatsapp";

const TITLE = "Como Funciona o Dplayer — Ativação com Código 98653 em 3 Passos";
const DESCRIPTION =
  "Aprenda como baixar, inserir o código 98653 e ativar o Dplayer IPTV 4K na Smart TV, TV Box, Fire TV Stick ou celular em menos de 5 minutos.";

const STEPS = [
  {
    num: "01",
    icon: Download,
    title: "Instale o aplicativo no seu aparelho",
    desc: "Em TV Box Android, Android TV e Fire TV Stick, abra o Downloader e informe o código 98653. Em Smart TVs Samsung ou LG, use a loja de apps indicada pelo nosso suporte.",
  },
  {
    num: "02",
    icon: MessageSquare,
    title: "Receba suas credenciais pelo WhatsApp",
    desc: "Solicite um teste grátis ou escolha seu plano (Mensal R$35, Trimestral R$100, Semestral R$170 ou Anual R$300). Enviamos login, lista M3U e instruções prontas em menos de 5 minutos.",
  },
  {
    num: "03",
    icon: Play,
    title: "Assista em 4K com EPG e favoritos",
    desc: "Carregue os 35.000+ canais ao vivo, filmes e séries na hora. Personalize seus favoritos, ative a senha parental (+18) e aproveite streaming fluido em H265.",
  },
];

const DEVICES = [
  {
    icon: Tv,
    name: "Smart TV Samsung, LG & Android TV",
    details: "Suporte para Tizen, webOS, Android TV e Google TV com controle remoto original e DNS otimizado.",
  },
  {
    icon: Monitor,
    name: "TV Box, Fire TV Stick & MAG",
    details: `Instalação ultrarrápida usando código ${DPLAYER_CODE} no Downloader + suporte completo a M3U, HLS, MPEGTS e RTMP.`,
  },
  {
    icon: Smartphone,
    name: "Celular Android, iPhone & PC",
    details: "Assista pelo Wi-Fi ou 4G/5G com ajuste de resolução (4K/FHD/HD/SD) para economizar dados móveis.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFuncionaPage,
});

function ComoFuncionaPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
            <span className="h-3 w-1 bg-[#1D4ED8]" aria-hidden="true" />
            <span>GUIA DE ATIVAÇÃO // CÓDIGO {DPLAYER_CODE}</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F1F5F9] sm:text-5xl">
            Como ativar o <span className="gradient-text">Dplayer</span> em menos de 5 minutos
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Sem instalações complicadas ou técnicos em casa. Siga o fluxo direto de 3 etapas e conte
            com nossa equipe no WhatsApp em caso de qualquer dúvida.
          </p>
        </div>

        {/* Highlight code banner */}
        <div className="mt-10 rounded-md border border-[#3B82F6]/45 bg-[#141B24] p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#60A5FA]">
              CÓDIGO DE DOWNLOAD RÁPIDO (DOWNLOADER)
            </span>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Use este código numérico no aplicativo Downloader em TV Box, Fire TV Stick e Android TV.
            </p>
          </div>
          <div className="rounded-sm border border-[#3B82F6] bg-[#0B0F14] px-6 py-3 font-mono text-3xl font-bold tracking-[0.2em] text-[#60A5FA] text-center">
            {DPLAYER_CODE}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {STEPS.map(({ num, icon: Icon, title, desc }) => (
            <article
              key={num}
              className="rounded-md border border-blue-500/22 bg-[#141B24] p-6 flex flex-col"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="font-mono text-sm font-bold text-[#60A5FA]">PASSO {num}</span>
                <div className="grid size-9 place-items-center rounded-sm border border-blue-500/25 bg-[#0B0F14] text-[#3B82F6]">
                  <Icon className="size-4" aria-hidden="true" />
                </div>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[#F1F5F9]">{title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">{desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
            Dispositivos homologados
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {DEVICES.map(({ icon: Icon, name, details }) => (
              <div
                key={name}
                className="rounded-md border border-blue-500/20 border-l-2 border-l-[#3B82F6] bg-[#141B24] p-6"
              >
                <Icon className="size-5 text-[#60A5FA]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#F1F5F9]">{name}</h3>
                <p className="mt-2 text-sm text-[#94A3B8]">{details}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Ajuda Ativação Dplayer Código 98653"
            label="Receber Ajuda e Teste Grátis"
            variant="whatsapp"
            size="lg"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura Como Funciona Dplayer"
            label="Assinar Agora"
            variant="primary"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
