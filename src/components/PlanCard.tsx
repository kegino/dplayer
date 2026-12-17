import { Check, Zap } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL, DPLAYER_CODE } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  monthlyEquivalent: string;
  period: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Filmes e Séries atualizados",
  "Qualidade 4K, Full HD, HD e SD",
  "Futebol, PPV e Esportes ao vivo",
  "Desenhos, Animes e Kids",
  "Adulto (+18) com senha PIN",
  "Conteúdos Legendados e Dublados",
  "Sem Travamentos — Engine H265",
  "Suporte M3U, MAG, HLS, MPEGTS, RTMP",
  `Ativação rápida (código ${DPLAYER_CODE})`,
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    monthlyEquivalent: "R$35,00 / mês",
    period: "1 mês de acesso completo",
    keyword: "Plano Mensal Dplayer",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$100",
    monthlyEquivalent: "R$30,00 / mês",
    period: "3 meses de acesso completo",
    keyword: "Plano Trimestral Dplayer",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    monthlyEquivalent: "R$28,33 / mês",
    period: "6 meses de acesso completo",
    keyword: "Plano Semestral Dplayer",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$300",
    monthlyEquivalent: "R$25,00 / mês",
    period: "12 meses de acesso completo",
    keyword: "Plano Anual Dplayer",
    featured: true,
    badge: "Melhor Custo-Benefício",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-md border transition-all duration-200 hover:-translate-y-1",
        plan.featured
          ? "bg-[#141B24] border-[#3B82F6] shadow-glow"
          : "bg-[#141B24]/90 border-blue-500/20 hover:border-blue-500/45",
      )}
    >
      {/* Top industrial stripe */}
      <div
        className={cn(
          "h-1 w-full rounded-t-md",
          plan.featured ? "bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#3B82F6]" : "bg-slate-800",
        )}
        aria-hidden="true"
      />

      <div className="flex flex-1 flex-col p-6">
        <header className="border-b border-slate-800/90 pb-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold uppercase tracking-tight text-[#F1F5F9]">
              {plan.name}
            </h3>
            {plan.badge && (
              <span className="inline-flex items-center gap-1 rounded-sm bg-[#1D4ED8] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-50">
                <Zap className="size-3 fill-current" aria-hidden="true" /> {plan.badge}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="font-display text-4xl font-bold tracking-tight text-[#F1F5F9]">
              {plan.price}
            </span>
            <span className="font-mono text-xs text-[#60A5FA]">{plan.monthlyEquivalent}</span>
          </div>
          <p className="mt-1.5 text-xs text-[#94A3B8]">{plan.period}</p>
        </header>

        <ul className="mt-5 flex-1 space-y-2.5 text-xs sm:text-sm">
          {PLAN_FEATURES.map((f) => (
            <li key={f} className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-[#3B82F6]" aria-hidden="true" />
              <span className="text-[#94A3B8]">{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-2 pt-4 border-t border-slate-800/80">
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword={plan.keyword}
            label="Assinar Agora"
            variant={plan.featured ? "primary" : "whatsapp"}
            size="md"
          />
          <WhatsAppButton
            keyword={`Teste Grátis ${plan.name} Dplayer`}
            label="Fazer Teste Grátis"
            variant="ghost"
            size="sm"
          />
        </div>
      </div>
    </article>
  );
}
