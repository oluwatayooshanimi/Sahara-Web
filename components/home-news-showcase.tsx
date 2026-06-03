import Link from "next/link";
import { news } from "@/data/site";
import { ArrowRightIcon } from "./icons";

export function HomeNewsShowcase() {
  const [featured, ...updates] = news;

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
      <article className="group overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_60px_rgba(24,24,24,.08)]">
        <Link href="/newsroom" className="focus-ring block">
          <div className="relative min-h-[520px] overflow-hidden">
            <img
              src={featured.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#181818]/90 via-[#181818]/24 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[.26em] text-[#ffb08f]">
                {featured.category} · {featured.date}
              </p>
              <h3 className="mt-4 max-w-2xl text-3xl font-light leading-tight sm:text-5xl">
                {featured.title}
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-6 text-white/78">{featured.summary}</p>
              <span className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm text-white transition group-hover:border-white group-hover:bg-white group-hover:text-[#181818]">
                Read story <ArrowRightIcon className="h-4 w-4" />
              </span>
            </div>
          </div>
        </Link>
      </article>

      <div className="grid gap-4">
        {updates.slice(0, 4).map((article) => (
          <article
            key={article.title}
            className="group overflow-hidden rounded-[1.5rem] border border-[#eadfda] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(24,24,24,.08)] motion-reduce:transition-none"
          >
            <Link href="/newsroom" className="focus-ring grid min-h-[116px] grid-cols-[120px_1fr] sm:grid-cols-[168px_1fr]">
              <div className="overflow-hidden bg-[#e8e8e8]">
                <img
                  src={article.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full min-h-[116px] w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>
              <div className="flex flex-col justify-center p-4 sm:p-5">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[.22em] text-[#c64237]">
                  {article.category} · {article.date}
                </p>
                <h3 className="mt-2 text-base font-light leading-snug text-[#333] sm:text-lg">
                  {article.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-2 self-start text-xs font-medium text-[#c64237]">
                  Read More <ArrowRightIcon className="h-3 w-3" />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
