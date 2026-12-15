import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, ArrowLeft } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL, DPLAYER_CODE } from "@/lib/whatsapp";
import { getPost, POSTS } from "@/content/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Artigo não encontrado — Dplayer" }, { name: "robots", content: "noindex" }],
      };
    }
    const path = `/blog/${params.slug}`;
    return {
      ...pageMeta({
        title: `${loaderData.title} — Blog Dplayer`,
        description: loaderData.description,
        path,
        image: loaderData.image,
        ogType: "article",
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: loaderData.title,
            description: loaderData.description,
            image: loaderData.image.startsWith("http")
              ? loaderData.image
              : `${SITE_URL}${loaderData.image}`,
            datePublished: loaderData.date,
            dateModified: loaderData.date,
            author: { "@type": "Organization", name: loaderData.author, url: SITE_URL },
            publisher: {
              "@type": "Organization",
              name: "Dplayer",
              logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon-512x512.png` },
            },
            mainEntityOfPage: `${SITE_URL}${path}`,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
              { "@type": "ListItem", position: 3, name: loaderData.title, item: `${SITE_URL}${path}` },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: loaderData.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: PostNotFound,
});

function PostNotFound() {
  return (
    <div className="pt-24 container-page py-20 text-center">
      <h1 className="font-display text-4xl font-bold text-[#F1F5F9]">Artigo não encontrado</h1>
      <p className="mt-3 text-[#94A3B8]">Continue explorando os tutoriais do Blog Dplayer.</p>
      <Link to="/blog" className="mt-6 inline-flex items-center gap-2 text-[#60A5FA] hover:underline">
        <ArrowLeft className="size-4" /> Voltar ao blog
      </Link>
    </div>
  );
}

function PostPage() {
  const post = Route.useLoaderData();
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb
          items={[
            { label: "Início", to: "/" },
            { label: "Blog", to: "/blog" },
            { label: post.title },
          ]}
        />
      </div>

      <header className="container-page">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
            <span className="h-3 w-1 bg-[#3B82F6]" aria-hidden="true" />
            <span>{post.category}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-[#F1F5F9] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            {post.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 font-mono text-xs text-[#94A3B8]">
            <span>{post.author}</span>
            <span aria-hidden="true">•</span>
            <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
            <span aria-hidden="true">•</span>
            <span className="flex items-center gap-1">
              <Clock className="size-3.5 text-[#3B82F6]" aria-hidden="true" /> {post.readTime}
            </span>
          </div>
        </div>
      </header>

      <figure className="container-page mt-8">
        <div className="mx-auto max-w-4xl aspect-[16/9] overflow-hidden rounded-md border border-blue-500/25 bg-[#141B24]">
          <img
            src={post.image}
            alt={post.imageAlt}
            title={post.imageTitle}
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      <div className="container-page mt-10 pb-16">
        <div className="mx-auto max-w-3xl space-y-5 text-base sm:text-lg text-[#94A3B8] leading-relaxed">
          {post.body.map((paragraph: string, i: number) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {/* Conversion Banner */}
        <div className="mx-auto mt-14 max-w-3xl rounded-md border border-[#3B82F6]/55 bg-[#0F1724] p-7 sm:p-9 relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-1.5 bg-[#3B82F6]" aria-hidden="true" />
          <div className="relative">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
              CÓDIGO {DPLAYER_CODE} • ATIVAÇÃO EM &lt; 5 MINUTOS
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              Pronto para rodar o Dplayer em 4K na sua tela?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#94A3B8]">
              Peça seu teste grátis no WhatsApp ou escolha um plano com 35.000+ canais, filmes e séries.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword={`Teste Grátis Dplayer via ${post.slug}`}
                label="Fazer Teste Grátis"
                variant="whatsapp"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword={`Assinatura Dplayer via ${post.slug}`}
                label="Assinar Agora"
                variant="primary"
              />
            </div>
          </div>
        </div>

        {/* Article FAQ */}
        <div className="mx-auto mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
            Perguntas frequentes deste guia
          </h2>
          <div className="mt-6">
            <FaqAccordion items={post.faq} />
          </div>
        </div>

        {/* Related Articles */}
        <div className="mx-auto mt-16 max-w-5xl border-t border-slate-800/80 pt-12">
          <h2 className="font-display text-2xl font-bold text-[#F1F5F9]">Continue lendo</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group rounded-md border border-blue-500/20 bg-[#141B24] overflow-hidden transition-all hover:-translate-y-1 hover:border-[#3B82F6]/55"
              >
                <div className="aspect-[16/9] overflow-hidden border-b border-slate-800">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    title={p.imageTitle}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#60A5FA]">
                    {p.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-sm font-bold text-[#F1F5F9] group-hover:text-[#60A5FA] transition-colors">
                    {p.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
