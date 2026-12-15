import { createFileRoute } from "@tanstack/react-router";
import {
  Cpu,
  Tv,
  Film,
  Trophy,
  Lock,
  Layers,
  Headphones,
  Wifi,
  Smartphone,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL, DPLAYER_CODE } from "@/lib/whatsapp";

const TITLE = "Benefícios do Dplayer — Engine H265 4K, 35.000+ Canais e Código 98653";
const DESCRIPTION =
  "Descubra os diferenciais técnicos do Dplayer: streaming 4K H265 sem travar, 35.000+ canais, VOD atualizado, controle parental e suporte diário no WhatsApp.";

const SPECS = [
  {
    code: "01",
    icon: Cpu,
    title: "Decodificação H265 (HEVC) de Alta Eficiência",
    desc: "Transmissões em 4K e Full HD consumindo até 45% menos banda que o padrão tradicional H264, garantindo fluidez superior em Wi-Fi ou fibra.",
  },
  {
    code: "02",
    icon: Tv,
    title: "Grade de 35.000+ Canais + EPG Completo",
    desc: "Canais abertos, fechados, jornalismo, documentários, filmes 24h e programação internacional organizados por categorias com guia EPG em tempo real.",
  },
  {
    code: "03",
    icon: Film,
    title: "Catálogo VOD com Filmes e Séries",
    desc: "Lançamentos recentes, trilogias clássicas, séries completas e animes disponíveis em opções dubladas e legendadas com atualização semanal.",
  },
  {
    code: "04",
    icon: Trophy,
    title: "Esportes e Futebol sem Congelamento",
    desc: "Rotas dedicadas no Brasil para acompanhar Brasileirão, Libertadores, Champions, Premier League, UFC, NBA e Fórmula 1 em 60 quadros por segundo.",
  },
  {
    code: "05",
    icon: Layers,
    title: "Multi-Protocolo: M3U, MAG, HLS, MPEGTS, RTMP",
    desc: "Flexibilidade técnica completa para alternar entre velocidade instantânea de zapping (MPEGTS) ou estabilidade adaptativa em Wi-Fi (HLS).",
  },
  {
    code: "06",
    icon: Smartphone,
    title: "Multiplataforma com Código 98653",
    desc: "Compatível com Smart TV Samsung, LG, Android TV, Google TV, TV Box, Amazon Fire TV Stick, Android, iPhone, iPad, Windows e Mac.",
  },
  {
    code: "07",
    icon: Lock,
    title: "Controle Parental Protegido por PIN",
    desc: "Tranque a categoria Adulto (+18) ou qualquer grupo de canais com senha numérica de 4 dígitos diretamente no menu do player.",
  },
  {
    code: "08",
    icon: Wifi,
    title: "Qualidade Adaptável (4K, Full HD, HD, SD)",
    desc: "Escolha a resolução certa para cada ambiente — 4K na Smart TV da sala ou HD leve no 4G/5G durante viagens.",
  },
  {
    code: "09",
    icon: Headphones,
    title: "Atendimento Técnico Humano no WhatsApp",
    desc: "Nada de robôs que não resolvem: especialistas prontos todos os dias para instalar via código 98653, ajustar buffer e renovar seu plano.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
            <span className="h-3 w-1 bg-[#1D4ED8]" aria-hidden="true" />
            <span>ESPECIFICAÇÕES // DPLAYER v4K</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F1F5F9] sm:text-5xl">
            Por que mais de 7.100 usuários escolhem o <span className="gradient-text">Dplayer</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Unimos servidores redundantes no Brasil, compressão H265 de última geração e ativação
            descomplicada pelo código <strong className="font-mono text-[#F1F5F9]">{DPLAYER_CODE}</strong>{" "}
            para entregar estabilidade industrial no dia a dia.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SPECS.map(({ code, icon: Icon, title, desc }) => (
            <article
              key={code}
              className="rounded-md border border-blue-500/20 border-l-2 border-l-[#3B82F6] bg-[#141B24] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#60A5FA]">{code}</span>
                <div className="grid size-9 place-items-center rounded-sm border border-blue-500/25 bg-[#0B0F14] text-[#3B82F6]">
                  <Icon className="size-4" aria-hidden="true" />
                </div>
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#F1F5F9]">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-md border border-[#3B82F6]/50 bg-[#0F1724] p-8 sm:p-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              Pronto para comprovar a estabilidade na sua tela?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#94A3B8]">
              Peça um teste grátis pelo WhatsApp ou ative imediatamente um dos planos a partir de R$35.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row shrink-0">
            <WhatsAppButton
              keyword="Teste Grátis Benefícios Dplayer"
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura Benefícios Dplayer"
              label="Assinar Agora"
              variant="primary"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
