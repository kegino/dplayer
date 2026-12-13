import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AttendantSync } from "@/components/AttendantSync";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { WHATSAPP_PHONE } from "@/lib/whatsapp";

function NotFoundComponent() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#0B0F14] px-4">
      <div className="max-w-md rounded-md border border-blue-500/25 bg-[#141B24] p-8 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
          ERRO // 404
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#F1F5F9]">
          Página não encontrada
        </h1>
        <p className="mt-4 text-sm text-[#94A3B8]">
          O endereço solicitado não existe. Volte para a página inicial do Dplayer.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-slate-50 transition-colors hover:bg-[#2563EB]"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#0B0F14] px-4">
      <div className="max-w-md rounded-md border border-blue-500/25 bg-[#141B24] p-8 text-center">
        <h1 className="font-display text-2xl font-bold text-[#F1F5F9]">
          Esta página não carregou
        </h1>
        <p className="mt-2 text-sm text-[#94A3B8]">
          Ocorreu uma falha inesperada. Tente recarregar ou retornar ao início do Dplayer.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-md bg-[#3B82F6] px-4 py-2 text-sm font-semibold text-slate-50 hover:bg-[#2563EB]"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="rounded-md border border-slate-700 px-4 py-2 text-sm font-semibold text-[#F1F5F9] hover:bg-slate-800"
          >
            Ir para o início
          </a>
        </div>
      </div>
    </div>
  );
}

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon-512x512.png`,
  sameAs: [] as string[],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: `+${WHATSAPP_PHONE}`,
      contactType: "customer support",
      areaServed: "BR",
      availableLanguage: ["Portuguese"],
    },
  ],
};

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "pt-BR",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/blog?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Dplayer — Player IPTV 4K com Código 98653 e 35.000+ Canais",
  description:
    "Dplayer IPTV 4K sem travamentos: mais de 35.000 canais, filmes, séries e futebol em H265. Ativação rápida com código 98653 em Smart TV, TV Box, Fire Stick e celular.",
  url: `${SITE_URL}/`,
  inLanguage: "pt-BR",
  about: {
    "@type": "Thing",
    name: "Dplayer",
    description:
      "Player e serviço IPTV 4K com código 98653, suporte a H265, M3U, MAG, HLS, MPEGTS, RTMP e mais de 35.000 canais e VOD.",
  },
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", "main p"],
  },
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0B0F14" },
      { name: "author", content: "Dplayer" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "alternate", type: "text/plain", title: "LLMs Context", href: "/llms.txt" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg?v=dplayer" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png?v=dplayer" },
      { rel: "icon", type: "image/webp", href: "/logo.webp?v=dplayer" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=dplayer" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "alternate", type: "application/rss+xml", title: "Dplayer — Blog", href: "/rss.xml" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(webPageSchema) },
      { type: "application/ld+json", children: JSON.stringify(orgSchema) },
      { type: "application/ld+json", children: JSON.stringify(siteSchema) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        {/* IndexaBot Universal Tracking Tag */}
        <script src="https://indexabot.zipdigital.site/track.js" async />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-dvh flex-col bg-[#0B0F14] text-[#F1F5F9]">
        <AttendantSync />
        <SiteHeader />
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
