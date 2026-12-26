import { AnswerTest } from "@/components/site/answer-test";
import { SectionTable } from "@/components/site/section-table";
import { pageHead, breadcrumbLd, ORG, SITE_URL } from "@/lib/seo";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import {
  BarChart3,
  ChevronRight,
  LayoutTemplate,
  Megaphone,
  MousePointerClick,
  PenTool,
  Search,
  type LucideIcon,
} from "lucide-react";

import { PageShell } from "@/components/site/page-shell";
import { Reveal } from "@/components/site/reveal";
import { FinalCta } from "@/components/site/final-cta";
import { founder } from "@/lib/founder-content";
import { posts, formatPostDate, getReadTime, type BlogPost } from "@/lib/blog-content";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Post not found — Race Digital" }, { name: "robots", content: "noindex" }],
      };
    }
    const { metaTitle, metaDescription, title, date, updated, author } = loaderData.post;
    const path = `/blog/${params.slug}`;
    return {
      ...pageHead({ title: metaTitle, description: metaDescription, path, type: "article" }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: title,
            description: metaDescription,
            datePublished: date,
            dateModified: updated ?? date,
            author:
              author === founder.name
                ? {
                    "@type": "Person",
                    "@id": `${SITE_URL}${founder.path}#person`,
                    name: author,
                    url: `${SITE_URL}${founder.path}`,
                  }
                : { "@type": "Person", name: author },
            publisher: { "@type": "Organization", name: ORG.name, url: SITE_URL },
            mainEntityOfPage: `${SITE_URL}${path}`,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: title, path },
            ]),
          ),
        },
      ],
    };
  },
  component: BlogPostRoute,
});

const categoryIcons: Record<string, LucideIcon> = {
  SEO: Search,
  PPC: MousePointerClick,
  "Paid Social": Megaphone,
  Content: PenTool,
  Analytics: BarChart3,
  "Web Design": LayoutTemplate,
};

function FeaturedImage({ post }: { post: BlogPost }) {
  if (post.image) {
    return (
      <img
        src={post.image}
        alt={post.title}
        className="aspect-[16/9] w-full rounded-3xl object-cover object-[center_55%]"
        fetchPriority="high"
        width={1600}
        height={900}
      />
    );
  }
  const Icon = categoryIcons[post.category] ?? Search;
  return (
    <div
      role="img"
      aria-label={`${post.category} — ${post.title}`}
      className="relative flex aspect-[21/9] w-full items-center justify-center overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-g-yellow-soft via-background to-g-blue-soft"
    >
      <span className="pointer-events-none absolute -left-16 -top-20 size-72 rounded-full bg-g-blue/10 blur-3xl" />
      <span className="pointer-events-none absolute -bottom-24 -right-10 size-80 rounded-full bg-g-blue/15 blur-3xl" />
      <span className="pointer-events-none absolute inset-6 rounded-[1.25rem] border border-g-blue/10 sm:inset-10" />
      <div className="relative flex flex-col items-center gap-4">
        <span className="flex size-20 items-center justify-center rounded-3xl border border-white bg-background/80 text-g-blue shadow-[0_24px_60px_-24px_rgba(242,101,34,0.7)] backdrop-blur-md sm:size-28">
          <Icon className="size-9 sm:size-12" strokeWidth={1.75} />
        </span>
        <span className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-g-blue-ink">
          {post.category}
        </span>
      </div>
    </div>
  );
}

function SectionList({ items, ordered }: { items: string[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <List
      className={`mt-5 space-y-3 pl-5 text-[1.02rem] leading-relaxed text-muted-foreground marker:text-g-blue-ink ${
        ordered ? "list-decimal" : "list-disc"
      }`}
    >
      {items.map((item) => (
        <li key={item} className="pl-1">
          {item}
        </li>
      ))}
    </List>
  );
}

function BlogPostRoute() {
  const { post } = Route.useLoaderData();
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <PageShell>
      <article>
        <header className="relative overflow-hidden border-b border-border bg-background">
          <span className="pointer-events-none absolute -right-40 -top-32 size-[440px] rounded-full bg-g-yellow-soft blur-3xl" />
          <div className="relative mx-auto max-w-[860px] px-5 pb-16 pt-14 md:px-8 md:pb-20 md:pt-20">
            <Link to="/blog" className="tag inline-block hover:text-foreground">
              ← all notes
            </Link>
            <div className="mt-8">
              <FeaturedImage post={post} />
            </div>
            <p className="mt-10 text-xs uppercase tracking-[0.18em] text-g-blue-ink">{post.category}</p>
            <h1 className="display-lg mt-4">{post.title}</h1>
            <p className="mt-7 text-[1.05rem] leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
            <p className="mt-8 border-t border-border pt-5 text-sm text-muted-foreground">
              <Link
                to={post.author === founder.name ? "/about/ritesh-priyankar" : "/team"}
                className="link-draw font-medium text-foreground"
              >
                {post.author}
              </Link>{" "}
              ·{" "}
              {post.updated ? `Updated ${formatPostDate(post.updated)}` : formatPostDate(post.date)} · {getReadTime(post)}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-[860px] px-5 py-16 md:px-8 md:py-24">
          {post.body.map((section, i) => (
            <Reveal key={section.heading} delay={(i % 3) * 60} className="mb-12 last:mb-0">
              <section>
                <h2 className="font-display text-[1.6rem] font-extrabold leading-tight tracking-tight sm:text-[2rem]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="mt-5 text-[1.02rem] leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
                {section.list && <SectionList items={section.list} ordered={section.ordered} />}
                {section.table && <SectionTable table={section.table} label={section.heading} />}
                {section.figure && (
                  <figure className="mt-6">
                    <img
                      src={section.figure.src}
                      alt={section.figure.alt}
                      width={section.figure.width}
                      height={section.figure.height}
                      loading="lazy"
                      className="h-auto w-full rounded-2xl border border-border"
                    />
                    <figcaption className="mt-3 text-sm text-muted-foreground">{section.figure.caption}</figcaption>
                  </figure>
                )}
                {section.widget === "answer-test" && <AnswerTest />}
                {section.after?.map((p) => (
                  <p key={p} className="mt-5 text-[1.02rem] leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
                {section.outcome && (
                  <p className="mt-6 rounded-2xl border border-g-blue/25 bg-g-blue-soft px-5 py-4 leading-relaxed text-foreground">
                    <strong className="font-display font-extrabold text-g-blue-ink">Done when: </strong>
                    {section.outcome}
                  </p>
                )}
              </section>
            </Reveal>
          ))}
          {post.related && (
            <ul className="mt-14 space-y-3 border-t border-border pt-8">
              {post.related.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-draw font-medium">
                    {l.label} →
                  </a>
                </li>
              ))}
            </ul>
          )}
          {post.sources && (
            <div className="mt-12 text-sm text-muted-foreground">
              <p className="font-medium text-foreground">Sources</p>
              <ul className="mt-3 space-y-2">
                {post.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="link-draw">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>

      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-20">
          <p className="tag">keep reading</p>
          <div className="mt-8">
            {more.map((p, i) => (
              <Reveal key={p.slug} delay={i * 60}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group grid gap-3 border-t border-border py-7 last:border-b md:grid-cols-[9rem_minmax(0,1fr)_auto] md:items-baseline md:gap-8"
                >
                  <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {p.category}
                  </span>
                  <h3 className="font-display text-[1.35rem] font-extrabold leading-tight tracking-tight transition-colors duration-300 group-hover:text-g-blue">
                    {p.title}
                  </h3>
                  <span className="pill-chip shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                    <ChevronRight className="size-4" strokeWidth={2.4} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </PageShell>
  );
}
