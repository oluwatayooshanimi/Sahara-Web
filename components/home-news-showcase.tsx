import Link from "next/link";
import { news } from "@/data/site";
import { ArrowRightIcon } from "./icons";

export function HomeNewsShowcase() {
  const [featured, ...updates] = news;

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
      <article className="group overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_60px_rgba(24,24,24,.08)]">
        <Link href="/newsroom" className="focus-ring block">
          <div className="overflow-hidden bg-[#e8e8e8]">
            <img
              src={featured.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-[360px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] sm:h-[460px] motion-reduce:transition-none"
            />
          </div>
          <div className="min-h-[280px] p-6 sm:p-8">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[.26em] text-[#c64237]">
              {featured.category} · {featured.date}
            </p>
            <h3 className="mt-4 max-w-2xl text-3xl font-light leading-tight text-[#3f3f3f] sm:text-5xl">
              {featured.title}
            </h3>
            <p className="mt-4 max-w-lg text-sm leading-6 text-[#777]">{featured.summary}</p>
            <span className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#d9c9c0] px-4 py-2 text-sm text-[#555] transition group-hover:border-[#c64237] group-hover:text-[#c64237]">
              Read story <ArrowRightIcon className="h-4 w-4" />
            </span>
          </div>
        </Link>
      </article>

      <div className="grid auto-rows-fr gap-4">
        {updates.slice(0, 4).map((article) => (
          <article
            key={article.title}
            className="group h-full overflow-hidden rounded-[1.5rem] border border-[#eadfda] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(24,24,24,.08)] motion-reduce:transition-none"
          >
            <Link href="/newsroom" className="focus-ring flex h-full flex-col">
              <div className="overflow-hidden bg-[#e8e8e8]">
                <img
                  src={article.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-[150px] w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <p className="font-mono text-[9px] font-semibold uppercase tracking-[.22em] text-[#c64237]">
                    {article.category} · {article.date}
                  </p>
                  <h3 className="mt-2 text-base font-light leading-snug text-[#333] sm:text-lg">
                    {article.title}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-2 self-start text-xs font-medium text-[#c64237]">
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
