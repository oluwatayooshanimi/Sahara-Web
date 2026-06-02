import Link from "next/link";
import { news } from "@/data/site";
import { ArrowRightIcon } from "./icons";

export function NewsGrid({ limit, showSummary = false }: { limit?: number; showSummary?: boolean }) {
  const items = typeof limit === "number" ? news.slice(0, limit) : news;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((article, i) => (
        <article key={article.title} className="group flex flex-col">
          {/* Image — rounded, taller on first card */}
          <div className="card-hover overflow-hidden rounded-3xl bg-[#e8e8e8]">
            <img
              src={article.image}
              alt=""
              loading="lazy"
              decoding="async"
              className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none ${i === 0 ? "h-72 sm:h-80" : "h-52"}`}
            />
          </div>

          {/* Category · date */}
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[.22em] text-[#a94a42]">
            {article.category}{article.category ? " · " : ""}{article.date}
          </p>

          {/* Title */}
          <h3 className="mt-1.5 text-lg font-light leading-snug text-[#333]">{article.title}</h3>

          {/* Summary — only when explicitly requested (newsroom page) */}
          {showSummary && (
            <p className="mt-2 text-sm leading-6 text-[#707070]">{article.summary}</p>
          )}

          <Link
            href="/newsroom"
            className="focus-ring pressable mt-4 inline-flex items-center gap-2 self-start rounded-full border border-[#ddd] px-4 py-1.5 text-xs text-[#555] transition hover:border-[#a94a42] hover:text-[#a94a42]"
          >
            Read More <ArrowRightIcon className="h-3 w-3" />
          </Link>
        </article>
      ))}
    </div>
  );
}
