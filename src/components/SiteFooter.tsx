import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { DPLAYER_CODE } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-blue-500/20 bg-[#080B10]">
      <div className="container-page py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 font-display text-xl font-bold text-[#F1F5F9]">
            <img
              src="/logo.webp"
              alt="Logo Dplayer"
              title="Dplayer IPTV 4K"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>Dplayer</span>
            <span className="rounded-sm border border-blue-500/35 bg-[#141B24] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#60A5FA]">
              CÓDIGO {DPLAYER_CODE}
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#94A3B8]">
            Dplayer entrega mais de 35.000 canais ao vivo, filmes, séries e esportes em 4K com
            engine H265 sem travamentos. Ativação guiada pelo código {DPLAYER_CODE} e suporte humano
            todos os dias no WhatsApp.
          </p>
          <div className="mt-6">
            <WhatsAppButton
              keyword="Suporte Dplayer Código 98653"
              label="Atendimento no WhatsApp"
              variant="whatsapp"
              size="sm"
            />
          </div>
        </div>

        <div>
          <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#60A5FA] uppercase">
            Plataforma
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
            <li>
              <Link to="/planos" className="hover:text-[#F1F5F9] transition-colors">
                Planos Dplayer
              </Link>
            </li>
            <li>
              <Link to="/beneficios" className="hover:text-[#F1F5F9] transition-colors">
                Benefícios Técnicos
              </Link>
            </li>
            <li>
              <Link to="/como-funciona" className="hover:text-[#F1F5F9] transition-colors">
                Como Ativar ({DPLAYER_CODE})
              </Link>
            </li>
            <li>
              <Link to="/teste" className="hover:text-[#F1F5F9] transition-colors">
                Teste Grátis Dplayer
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-[#F1F5F9] transition-colors">
                Tutoriais &amp; Blog
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-[#F1F5F9] transition-colors">
                Perguntas Frequentes
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#60A5FA] uppercase">
            Institucional
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
            <li>
              <Link to="/contato" className="hover:text-[#F1F5F9] transition-colors">
                Contato e Suporte
              </Link>
            </li>
            <li>
              <Link to="/politica-de-privacidade" className="hover:text-[#F1F5F9] transition-colors">
                Política de Privacidade
              </Link>
            </li>
            <li>
              <Link to="/termos-de-uso" className="hover:text-[#F1F5F9] transition-colors">
                Termos de Uso
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-[#94A3B8] sm:flex-row">
          <span>© {year} Dplayer. Todos os direitos reservados.</span>
          <span className="font-mono text-[11px] text-slate-500">
            H265 • M3U • MAG • HLS • MPEGTS • RTMP
          </span>
        </div>
      </div>
    </footer>
  );
}
