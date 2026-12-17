import { createFileRoute } from "@tanstack/react-router";
import { Check, Timer, Tv, ShieldCheck, Radio } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL, DPLAYER_CODE } from "@/lib/whatsapp";

const TITLE = "Teste Grátis Dplayer — Valide 35.000+ Canais em 4K com Código 98653";
const DESCRIPTION =
  "Solicite seu teste grátis Dplayer pelo WhatsApp sem cartão de crédito. Ative com código 98653 e confira estabilidade H265 em Smart TV, TV Box, Fire Stick e celular.";

const TEST_INCLUDES = [
  "Acesso liberado para testar canais ao vivo em 4K, Full HD, HD e SD",
  "Amostra real da biblioteca de filmes, séries, esportes e programação infantil",
  "Orientação completa para instalar com o código 98653 em menos de 5 minutos",
  "Validação da velocidade de zapping, guia EPG e codec H265 na sua internet",
  "Zero cobrança, zero cartão de crédito e zero compromisso automático",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
              <span className="h-3 w-1 bg-[#22C55E]" aria-hidden="true" />
              <span>LIBERAÇÃO IMEDIATA // WHATSAPP</span>
            </div>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F1F5F9] sm:text-5xl">
              Faça seu <span className="gradient-text">Teste Grátis Dplayer</span> agora
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              Antes de escolher qualquer plano, comprove diretamente na sua Smart TV, TV Box, Fire
              TV Stick ou celular como o Dplayer roda canais em 4K H265 sem engasgos.
            </p>

            <ul className="mt-8 space-y-3">
              {TEST_INCLUDES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-md border border-blue-500/18 bg-[#141B24] p-4 text-sm text-[#F1F5F9]"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Quero Teste Grátis Dplayer Código 98653"
                label="Solicitar Teste Grátis no WhatsApp"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura Direta Dplayer"
                label="Assinar Agora"
                variant="primary"
                size="lg"
              />
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-md border border-blue-500/30 bg-[#141B24] p-6 sm:p-7">
            <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                CHECKLIST DE TESTE
              </span>
              <span className="font-mono text-xs text-[#4ADE80]">DISPONÍVEL</span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <Radio className="mt-0.5 size-5 text-[#3B82F6] shrink-0" />
                <div>
                  <h2 className="font-display text-sm font-bold text-[#F1F5F9]">
                    Código Downloader: {DPLAYER_CODE}
                  </h2>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    Tenha o código em mãos para baixar o Dplayer em segundos no Android TV, TV Box ou Fire Stick.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Timer className="mt-0.5 size-5 text-[#3B82F6] shrink-0" />
                <div>
                  <h2 className="font-display text-sm font-bold text-[#F1F5F9]">
                    Atendimento em &lt; 5 minutos
                  </h2>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    Basta informar qual aparelho você utiliza para receber as credenciais no formato exato.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Tv className="mt-0.5 size-5 text-[#3B82F6] shrink-0" />
                <div>
                  <h2 className="font-display text-sm font-bold text-[#F1F5F9]">
                    Internet recomendada
                  </h2>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    15 Mbps para Full HD H265 e 25+ Mbps para canais 4K (preferencialmente Wi-Fi 5 GHz ou cabo).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 size-5 text-[#3B82F6] shrink-0" />
                <div>
                  <h2 className="font-display text-sm font-bold text-[#F1F5F9]">
                    Aprovou? Planos a partir de R$35
                  </h2>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    Mensal R$35, Trimestral R$100, Semestral R$170 ou Anual R$300 com liberação imediata.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
