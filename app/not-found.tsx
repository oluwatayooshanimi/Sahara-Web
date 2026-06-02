import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grain grid min-h-[75dvh] place-items-center bg-ink px-5 pb-20 pt-36 text-center text-cream">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-sun">404 · Page not found</p>
        <h1 className="mt-5 font-serif text-6xl sm:text-8xl">Let&apos;s find a better route.</h1>
        <p className="mx-auto mt-5 max-w-xl leading-8 text-cream/70">The page you requested is not part of this site. Return home to continue exploring Sahara Group.</p>
        <Link className="focus-ring mt-8 inline-flex bg-ember px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-sun hover:text-ink" href="/">Return home</Link>
      </div>
    </section>
  );
}
