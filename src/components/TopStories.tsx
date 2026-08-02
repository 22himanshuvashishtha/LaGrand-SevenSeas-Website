import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import ArticleImage from "@/components/ArticleImage";
import type { Article } from "@/lib/constants";
import { formatDate, categoryToSlug } from "@/lib/article-utils";

interface TopStoriesProps {
  articles: Article[];
}

export default function TopStories({ articles }: TopStoriesProps) {
  if (articles.length === 0) return null;

  const [lead, ...rest] = articles;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-4 pt-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">
          Editor&apos;s Pick
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Top Stories
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md lg:col-span-7">
          <Link
            href={`/post/${lead.slug}`}
            className="relative block aspect-[16/10] overflow-hidden"
          >
            <ArticleImage
              src={lead.image}
              alt={lead.title}
              priority
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
          <div className="flex flex-1 flex-col p-6">
            <div className="mb-3 flex items-center gap-3">
              <Link
                href={`/category/${categoryToSlug(lead.category)}`}
                className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent"
              >
                {lead.category}
              </Link>
              <time dateTime={lead.date} className="text-xs text-muted">
                {formatDate(lead.date)}
              </time>
            </div>
            <Link href={`/post/${lead.slug}`} className="flex flex-1 flex-col">
              <h3 className="text-2xl font-bold leading-tight text-foreground transition-colors group-hover:text-accent lg:text-[1.65rem]">
                {lead.title}
              </h3>
              <p className="mt-3 line-clamp-3 text-base leading-relaxed text-muted">
                {lead.excerpt}
              </p>
            </Link>
          </div>
        </article>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2">
          {rest.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
