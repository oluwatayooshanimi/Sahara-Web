import { HomeIcon } from "./icons";

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="inner-hero flex min-h-[672px] items-end px-5 pb-14 pt-36 text-white sm:px-8 lg:px-11">
      <div className="mx-auto w-full max-w-[1380px]">
        <p className="flex items-center gap-2 text-xs tracking-[0.16em] text-white/75"><HomeIcon className="h-3 w-3" /> Home <span>/</span> {eyebrow}</p>
        <h1 className="mt-6 max-w-4xl text-balance text-6xl font-light leading-none sm:text-7xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-white/80">{intro}</p>
      </div>
    </section>
  );
}
