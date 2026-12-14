import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL, DPLAYER_CODE } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        scrolled
          ? "bg-[#0B0F14]/95 border-slate-800 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
          : "bg-[#0B0F14]/90 border-slate-800/80 backdrop-blur",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#F1F5F9]"
          aria-label="Dplayer — Início"
        >
          <img
            src="/logo.webp"
            alt="Logo Dplayer"
            title="Dplayer — Player IPTV 4K"
            width={36}
            height={36}
            decoding="async"
            className="size-9 shrink-0 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
          />
          <span className="flex items-center gap-2">
            <span>Dplayer</span>
            <span className="hidden sm:inline-block rounded-sm border border-blue-500/35 bg-[#141B24] px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#60A5FA]">
              #{DPLAYER_CODE}
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-0.5">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-sm px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#94A3B8] transition-colors hover:bg-[#141B24] hover:text-[#F1F5F9]"
              activeProps={{
                className:
                  "text-[#60A5FA] bg-[#141B24] border-b-2 border-[#3B82F6]",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura Dplayer"
            label="Assinar Agora"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="lg:hidden inline-flex size-10 items-center justify-center rounded-sm border border-slate-800 bg-[#141B24] text-[#F1F5F9] hover:border-blue-500/40"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-800 bg-[#0B0F14]/98 backdrop-blur-md">
          <nav aria-label="Menu móvel" className="container-page py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-sm px-3 py-2.5 text-sm font-semibold uppercase tracking-wider text-[#94A3B8] hover:bg-[#141B24] hover:text-[#F1F5F9]"
                activeProps={{
                  className: "text-[#60A5FA] bg-[#141B24] border-l-2 border-[#3B82F6]",
                }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-slate-800 flex flex-col gap-2">
              <WhatsAppButton
                keyword="Teste Grátis Dplayer Código 98653"
                label="Fazer Teste Grátis"
                variant="whatsapp"
                size="md"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura Dplayer"
                label="Assinar Agora"
                variant="primary"
                size="md"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
