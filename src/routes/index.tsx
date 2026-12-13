import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Cpu,
  Tv,
  Film,
  Trophy,
  ShieldCheck,
  Headphones,
  ArrowRight,
  Terminal,
  ChevronRight,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL, DPLAYER_CODE } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "Dplayer — Player IPTV 4K com Código 98653 e 35.000+ Canais";
const DESCRIPTION =
  "Dplayer IPTV 4K sem travamentos: mais de 35.000 canais ao vivo, filmes, séries e futebol em H265. Ative pelo código 98653 em Smart TV, TV Box, Fire Stick e celular. Teste grátis no WhatsApp.";

const FEATURE_MATRIX = [
  {
    index: "01",
    icon: Cpu,
    title: "Engine H265 Sem Travamentos",
    desc: "Decodificação HEVC/H265 com CDN brasileira dedicada para entregar 4K e Full HD contínuo mesmo em jogos de pico.",
  },
  {
    index: "02",
    icon: Tv,
    title: "35.000+ Canais ao Vivo",
    desc: "Grade nacional e internacional com guia EPG atualizado, troca rápida de canais e múltiplas faixas de qualidade (4K, FHD, HD, SD).",
  },
  {
    index: "03",
    icon: Film,
    title: "Biblioteca VOD Completa",
    desc: "Filmes em lançamento, séries completas, novelas e animes com áudio dublado ou legendado renovados semanalmente.",
  },
  {
    index: "04",
    icon: Trophy,
    title: "Futebol e Esportes em 60fps",
    desc: "Brasileirão, Libertadores, Champions League, UFC, F1, NBA e canais pay-per-view reunidos em um só reprodutor.",
  },
  {
    index: "05",
    icon: ShieldCheck,
    title: "Compatibilidade Total + PIN",
    desc: "Suporte nativo para M3U, MAG, HLS, MPEGTS e RTMP, além de controle parental por senha na categoria adulto (+18).",
  },
  {
    index: "06",
    icon: Headphones,
    title: "Ativação Guiada #98653",
    desc: "Suporte humano todos os dias no WhatsApp acompanhando download via código 98653, ajustes de buffer e renovação.",
  },
];

const ONBOARDING_STEPS = [
  {
    step: "01",
    title: "Baixe o Dplayer",
    desc: "Instale no seu TV Box, Fire TV Stick, Smart TV Samsung/LG, Android TV ou smartphone em poucos cliques.",
  },
  {
    step: "02",
    title: `Use o código ${DPLAYER_CODE} e receba seu acesso no WhatsApp`,
    desc: "Informe o código 98653 no Downloader ou chame nossa equipe no WhatsApp para liberação imediata do seu login.",
  },
  {
    step: "03",
    title: "Reprodução instantânea em 4K",
    desc: "Carregue sua grade com 35.000+ canais, filmes, séries e guia EPG com ativação concluída em menos de 5 minutos.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Dplayer — Assinatura IPTV 4K Código 98653",
          category: "Streaming IPTV",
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
            url: `${SITE_URL}/planos`,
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
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Guias e tutoriais técnicos Dplayer",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* 3x2 Sharp-Edged Gunmetal Feature Matrix */}
      <section className="py-20 sm:py-24 bg-[#0B0F14]">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="ARQUITETURA // DPLAYER"
              title={
                <>
                  Engenharia de streaming <span className="gradient-text">feita para não travar</span>
                </>
              }
              description="Seis pilares técnicos que fazem do Dplayer a escolha principal de mais de 7.100 usuários em Smart TVs, TV Box e dispositivos móveis."
            />
            <Link
              to="/beneficios"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#60A5FA] hover:text-[#F1F5F9] shrink-0"
            >
              Ver especificações <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_MATRIX.map(({ index, icon: Icon, title, desc }) => (
              <article
                key={index}
                className="group relative rounded-md border border-blue-500/20 border-l-2 border-l-[#3B82F6] bg-[#141B24] p-6 transition-all duration-200 hover:border-blue-500/45 hover:bg-[#17202B]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold tracking-widest text-[#60A5FA]">
                    {index}
                  </span>
                  <div className="grid size-9 place-items-center rounded-sm border border-blue-500/25 bg-[#0B0F14] text-[#3B82F6] transition-colors group-hover:bg-[#3B82F6] group-hover:text-slate-50">
                    <Icon className="size-4" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#F1F5F9]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section: Brushed-Metal 4-Column Comparison Deck */}
      <section id="planos" className="py-20 sm:py-24 border-t border-slate-800/80 bg-[#0D1219]">
        <div className="container-page">
          <SectionHeading
            eyebrow="PLANOS // ASSINATURA DPLAYER"
            title={
              <>
                Escolha seu ciclo de acesso <span className="gradient-text">sem taxas ocultas</span>
              </>
            }
            description="Todos os planos liberam a mesma grade completa de 35.000+ canais, filmes, séries em 4K H265 e suporte humano via WhatsApp."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-md border border-slate-800 bg-[#141B24]/70 px-5 py-4">
            <p className="font-mono text-xs text-[#94A3B8]">
              PAGAMENTO SEGURO VIA PIX, CARTÃO OU BOLETO • LIBERAÇÃO IMEDIATA COM CÓDIGO{" "}
              <strong className="text-[#60A5FA]">{DPLAYER_CODE}</strong>
            </p>
            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#60A5FA] hover:underline"
            >
              Comparar planos detalhados <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3-Step Technical Onboarding Bar */}
      <section className="py-20 sm:py-24 border-t border-slate-800/80 bg-[#0B0F14]">
        <div className="container-page">
          <SectionHeading
            eyebrow={`ONBOARDING // CÓDIGO ${DPLAYER_CODE}`}
            title="Ativação técnica em 3 etapas rápidas"
            description="Do download ao primeiro canal em 4K na tela em menos de 5 minutos, com acompanhamento real pelo WhatsApp."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {ONBOARDING_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative flex flex-col justify-between rounded-md border border-blue-500/22 bg-[#141B24] p-6"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <span className="inline-flex items-center gap-2 font-mono text-sm font-bold text-[#60A5FA]">
                      <span className="rounded-sm bg-[#3B82F6]/15 px-2 py-0.5 border border-blue-500/35">
                        ETAPA {item.step}
                      </span>
                    </span>
                    {idx < ONBOARDING_STEPS.length - 1 && (
                      <ChevronRight
                        className="hidden md:block size-5 text-[#3B82F6]/70"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#F1F5F9]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              to="/como-funciona"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#60A5FA] hover:text-[#F1F5F9]"
            >
              Ver guia completo de instalação por aparelho{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* High-Contrast Electric-Blue & Carbon CTA Panel */}
      <section className="py-16 sm:py-20 border-t border-slate-800/80 bg-[#0D1219]">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-md border border-[#3B82F6]/60 bg-[#0F1724] p-8 sm:p-12 shadow-glow">
            <div className="absolute inset-0 steel-grid-bg opacity-50" aria-hidden="true" />
            <div
              className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#60A5FA] via-[#3B82F6] to-[#1D4ED8]"
              aria-hidden="true"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
                  <Terminal className="size-4" aria-hidden="true" />
                  <span>TESTE IMEDIATO // SEM CARTÃO DE CRÉDITO</span>
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
                  Valide o Dplayer em 4K na sua tela agora mesmo
                </h2>
                <p className="mt-3 max-w-2xl text-base text-[#94A3B8]">
                  Peça seu teste grátis no WhatsApp, ative com o código{" "}
                  <strong className="font-mono text-[#F1F5F9]">{DPLAYER_CODE}</strong> e confira na
                  prática a estabilidade dos nossos servidores H265 antes de escolher seu plano.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row lg:justify-end">
                <WhatsAppButton
                  keyword="Teste Grátis Dplayer Código 98653"
                  label="Fazer Teste Grátis"
                  variant="whatsapp"
                  size="lg"
                />
                <WhatsAppButton
                  href={CHECKOUT_URL}
                  keyword="Assinatura Dplayer"
                  label="Assinar Agora"
                  variant="primary"
                  size="lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Technical FAQ Accordion */}
      <section className="py-20 sm:py-24 border-t border-slate-800/80 bg-[#0B0F14]">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="FAQ TÉCNICO"
                title="Dúvidas frequentes sobre o Dplayer"
                description="Respostas objetivas sobre o código 98653, aparelhos compatíveis, requisitos de internet e planos."
              />
              <div className="mt-6 flex flex-col gap-2 text-sm text-[#94A3B8]">
                <Link
                  to="/faq"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#60A5FA] hover:underline"
                >
                  Abrir central de perguntas completa <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#60A5FA] hover:underline"
                >
                  Ler tutoriais de configuração <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={HOME_FAQ} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
