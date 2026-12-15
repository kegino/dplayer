import { Star, Cpu, Tv, ShieldCheck, Timer, Radio } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL, DPLAYER_CODE } from "@/lib/whatsapp";

const TELEMETRY_SPECS = [
  { label: "Código Rápido", value: DPLAYER_CODE, icon: Radio, accent: true },
  { label: "Catálogo", value: "35.000+ Canais & VOD", icon: Tv, accent: false },
  { label: "Resolução", value: "4K / Full HD / H265", icon: Cpu, accent: false },
  { label: "Ativação", value: "< 5 minutos", icon: Timer, accent: true },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-16 border-b border-slate-800/80">
      <img
        src={heroBg}
        alt="Dplayer — interface industrial IPTV 4K para filmes, séries, esportes e canais ao vivo"
        title="Dplayer IPTV 4K com Código 98653"
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-50"
      />
      {/* Heavy carbon-steel gradient masks */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B0F14] via-[#0B0F14]/88 to-[#0B0F14]/75"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0B0F14] via-transparent to-[#0B0F14]/70"
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 steel-grid-bg opacity-45" aria-hidden="true" />

      <div className="container-page relative py-16 sm:py-24 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 cols: Industrial Spec Hero Copy */}
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-2.5 rounded-sm border border-blue-500/35 bg-[#141B24]/90 px-3.5 py-1.5 font-mono text-xs font-medium tracking-wide text-[#60A5FA]">
              <span className="size-2 rounded-full bg-[#22C55E] animate-pulse" aria-hidden="true" />
              <span>Dplayer • Código {DPLAYER_CODE} • Engine H265 4K</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#F1F5F9] sm:text-5xl lg:text-6xl">
              Dplayer: <span className="gradient-text">IPTV 4K estável</span> com ativação pelo código{" "}
              <span className="font-mono text-[#60A5FA]">{DPLAYER_CODE}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              Transforme sua Smart TV, TV Box, Fire TV Stick ou celular em uma central de streaming
              com mais de <strong className="text-[#F1F5F9]">35.000 canais ao vivo, filmes, séries e futebol</strong>{" "}
              sem travamentos. Liberação guiada no WhatsApp e planos a partir de{" "}
              <strong className="text-[#F1F5F9]">R$35</strong>.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-800/90 pt-6">
              <div className="flex items-center gap-1.5" aria-label="Avaliação 4,9 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-[#60A5FA] text-[#60A5FA]" aria-hidden="true" />
                ))}
                <span className="ml-1 font-mono text-sm font-bold text-[#F1F5F9]">4,9/5</span>
              </div>
              <p className="text-sm text-[#94A3B8]">
                Mais de <strong className="text-[#F1F5F9]">7.100 usuários ativos</strong> no Dplayer
              </p>
            </div>
          </div>

          {/* Right 5 cols: Brushed-Metal Telemetry Panel */}
          <div className="lg:col-span-5">
            <aside
              aria-label="Especificações técnicas do Dplayer"
              className="rounded-md border border-blue-500/25 bg-[#141B24]/92 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md"
            >
              <div className="flex items-center justify-between border-b border-blue-500/20 bg-[#0F151D] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-3.5 w-1 bg-[#1D4ED8]" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F1F5F9]">
                    TELEMETRIA // DPLAYER
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#22C55E]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#4ADE80]">
                  <span className="size-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                  ONLINE
                </span>
              </div>

              <div className="divide-y divide-slate-800/80 px-5">
                {TELEMETRY_SPECS.map(({ label, value, icon: Icon, accent }) => (
                  <div key={label} className="flex items-center justify-between gap-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="grid size-8 place-items-center rounded-sm border border-blue-500/25 bg-[#0B0F14] text-[#3B82F6]">
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                        {label}
                      </span>
                    </div>
                    <span
                      className={
                        accent
                          ? "font-mono text-sm font-bold text-[#60A5FA]"
                          : "font-mono text-sm font-semibold text-[#F1F5F9]"
                      }
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-blue-500/20 bg-[#0F151D]/90 px-5 py-4">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#94A3B8]">
                  <span className="flex items-center gap-1.5 text-[#F1F5F9]">
                    <ShieldCheck className="size-3.5 text-[#3B82F6]" aria-hidden="true" />
                    Protocolos
                  </span>
                  <span>M3U • MAG • HLS • MPEGTS • RTMP</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
