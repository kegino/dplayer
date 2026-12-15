import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, ArrowRight } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { POSTS } from "@/content/posts";

const TITLE = "Blog Dplayer — Tutoriais, Código 98653, Smart TV e Performance 4K";
const DESCRIPTION =
  "Guias práticos e técnicos do Dplayer: instalação com código 98653, otimização H265 sem buffering, Smart TV Samsung/LG, TV Box, Fire TV Stick, EPG e controle parental.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Artigos técnicos do Blog Dplayer",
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
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Blog" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
            <span className="h-3 w-1 bg-[#1D4ED8]" aria-hidden="true" />
            <span>BASE DE CONHECIMENTO // DPLAYER</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F1F5F9] sm:text-5xl">
            Guias técnicos e tutoriais do <span className="gradient-text">Dplayer</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Artigos escritos pela nossa equipe técnica para extrair estabilidade máxima em 4K H265,
            ativar o código 98653 e configurar Smart TVs, TV Box, Fire Stick e smartphones.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group rounded-md border border-blue-500/20 bg-[#141B24] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:border-[#3B82F6]/60"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#0B0F14] border-b border-slate-800">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  title={post.imageTitle}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={675}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#60A5FA]">
                  {post.category}
                </span>
                <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[#F1F5F9] group-hover:text-[#60A5FA] transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2.5 text-sm text-[#94A3B8] line-clamp-3 flex-1">
                  {post.description}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-[#94A3B8]">
                  <div className="flex items-center gap-2 font-mono">
                    <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                    <span aria-hidden="true">•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" aria-hidden="true" /> {post.readTime}
                    </span>
                  </div>
                  <ArrowRight className="size-4 text-[#3B82F6] transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
