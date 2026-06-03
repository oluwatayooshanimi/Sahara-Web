import type { Metadata } from "next";
import Link from "next/link";
import { sustainabilityPolicies } from "@/data/sustainability";
import { FaqAccordion } from "./FaqAccordion";
import { ArrowDownIcon } from "@/components/icons";
import { AnimateIn } from "@/components/animate-in";

export const metadata: Metadata = {
  title: "Sustainability",
  description: "Sahara Group's approach to responsible energy, inclusive growth and lasting societal impact.",
};

const sustainabilityHero = "/IMAGE/electric-bus-hero.jpg";

export default function SustainabilityPage() {
  return (
    <>
      <section
        className="relative flex min-h-[672px] items-end overflow-hidden bg-[#0f741f] bg-cover bg-center px-5 pb-14 pt-36 text-white sm:px-8 lg:px-12"
        style={{ backgroundImage: `url("${sustainabilityHero}")` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
        <div className="relative mx-auto w-full max-w-[1344px]">
          <div className="flex items-center gap-2 text-xs text-white/85">
            <Link className="focus-ring rounded-sm hover:text-white" href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <span className="rounded-md bg-white px-2 py-1 text-[11px] text-[#e56a78]">Sustainability</span>
          </div>
          <h1 className="anim-fade-up mt-4 text-5xl font-light tracking-[-0.05em] sm:text-6xl" style={{ animationDelay: "0.2s" }}>Sustainability</h1>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1344px] gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <AnimateIn as="p" className="text-[10px] font-semibold uppercase tracking-[.28em] text-[#EC4D27]">Our Approach</AnimateIn>
            <AnimateIn as="h2" delay={80} className="mt-3 max-w-[760px] text-3xl font-light leading-tight tracking-[-0.035em] text-[#777] sm:text-5xl">
              People power our business.
            </AnimateIn>
            <AnimateIn delay={140} className="mt-8 max-w-[650px] space-y-5 text-sm leading-7 text-[#555]">
              <p>
                Long-term success is built on integrity — in our people, our operations, and our relationships with communities and suppliers. Every employee, vendor, and partner is held to clear standards.
              </p>
              <p>
                Sustainability extends beyond our operations. Across our value chain, we create economic growth and lasting impact in every community we serve.
              </p>
            </AnimateIn>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#e9ecef]">
            <img
              src="/IMAGE/egbin-power.jpg"
              alt="Sahara sustainability operations"
              className="h-[360px] w-full object-cover lg:h-[440px]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181818]/55 to-transparent p-6 text-white">
              <p className="max-w-sm text-sm leading-6 text-white/85">Responsible energy, practical impact, and clear standards across every market.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative min-h-[566px] overflow-hidden bg-[#173611] px-5 py-12 text-white sm:px-8 lg:px-12">
        <iframe
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[160%] -translate-x-1/2 -translate-y-1/2 opacity-55"
          src="https://www.youtube-nocookie.com/embed/zgpcKIFDBSw?autoplay=1&controls=0&mute=1&rel=0&modestbranding=1&loop=1&playlist=zgpcKIFDBSw"
          title="Sahara Group sustainability background video"
          tabIndex={-1}
          allow="autoplay; encrypted-media"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#ee5b31]/90 via-[#8d4e25]/80 to-[#05310a]/95" />
        <div className="relative mx-auto flex min-h-[470px] max-w-[1344px] flex-col justify-between">
          <p className="max-w-[820px] text-3xl font-light leading-tight tracking-[-0.04em] sm:text-4xl">
            Aligned with the UN SDGs — building relationships that drive social development, environmental protection, and economic progress at every scale.
          </p>
          <article className="glass-edge ml-auto mt-10 max-w-[400px] rounded-[2rem] bg-[#181818]/25 p-6 backdrop-blur-sm">
            <h2 className="text-3xl font-light tracking-[-0.04em]">Ethics &amp; Compliance</h2>
            <p className="mt-2 text-sm leading-5 text-white/65">
              Our Code of Ethics guides how every employee, manager, and vendor upholds our values.
            </p>
            <Link className="focus-ring pressable mt-5 inline-flex rounded-xl bg-[#63e63b] px-6 py-3 text-sm text-[#2b5425] hover:bg-[#78ef56]" href="/newsroom">
              Download Full Report
            </Link>
          </article>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="relative mx-auto min-h-[360px] max-w-[1344px] overflow-hidden rounded-[2.25rem] bg-[#ed5d34] px-6 py-8 text-white sm:px-10 lg:px-12">
          <img src="/IMAGE/199A1286.JPG" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-multiply" />
          <div className="relative grid min-h-[296px] gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center">
            <div>
              <h2 className="max-w-[540px] text-4xl font-light leading-none tracking-[-0.06em] sm:text-5xl">Fostering Inclusion &amp; Diversity</h2>
              <p className="mt-6 max-w-[620px] text-sm leading-6 text-white/85">
                Clear policies and targets are closing the gender gap — building a workforce that reflects the world we operate in.
              </p>
            </div>
            <div className="grid gap-3">
              {sustainabilityPolicies.map((policy) => (
                <div className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 text-[#5d5d5d]" key={policy}>
                  <span className="text-lg font-light sm:text-xl">{policy}</span>
                  <ArrowDownIcon className="ml-4 h-5 w-5 shrink-0 text-[#ef5e37]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1344px]">
          <h2 className="text-4xl font-light tracking-[-0.05em] text-[#5f5f5f]">Key Governing Policies</h2>
          <p className="mt-2 text-sm text-[#999]">Download any policy document below.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "ESG Risk Management Policy",
              "Anti-Corruption & Anti-Bribery Policy",
              "Anti-Money Laundering Policy",
              "Anti-Modern Slavery Policy",
              "Anti-Tax Evasion Policy",
              "Code of Conduct & Business Principles",
              "Conflict of Interest Policy",
              "Data Protection & Privacy",
              "Gift & Hospitality Policy",
              "HSSE Policy",
              "Stakeholder Engagement Policy",
              "Whistleblowing Policy",
            ].map((policy) => (
              <div
                key={policy}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#eee] bg-white px-5 py-4 transition hover:border-[#EC4D27]/30 hover:bg-[#fdf5f3]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#EC4D27]" />
                  <span className="text-sm font-light text-[#444] leading-snug">{policy}</span>
                </div>
                <svg className="h-4 w-4 shrink-0 text-[#EC4D27]" viewBox="0 0 16 16" fill="none">
                  <path d="M8 2v8m0 0l-3-3m3 3l3-3M3 13h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f5f5] px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1344px]">
          <h2 className="text-center text-3xl font-light tracking-[-0.04em] text-[#555] sm:text-4xl">Frequently Asked Questions</h2>
          <div className="mt-7">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </>
  );
}
