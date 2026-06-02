import type { Metadata } from "next";
import Link from "next/link";
import { OperationsStack } from "@/components/operations-stack";
import { publicImages } from "@/data/site";
import { HomeIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Operations",
  description: "Explore Sahara Group's connected energy and infrastructure capabilities.",
};

const related = [
  ["#181818", "Our Leadership & Governance", "Accountability and transparency.", "/about"],
  ["#f52a20", "Our Global Footprint", "Global presence. Local relevance.", "/contact"],
  ["#f14a20", "The Journey So Far", "Deliberate choices. Disciplined execution.", "/about"],
  ["#ffb817", "Beyond energy demands", "Systems that help communities thrive.", "/sustainability"],
];

export default function OperationsPage() {
  return (
    <>
      <section className="relative flex min-h-[672px] overflow-hidden bg-[#555] px-5 pb-14 pt-36 text-white sm:px-8 lg:px-12">
        <img src={publicImages.upstream} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#181818]/35" />
        <div className="relative mx-auto flex w-full max-w-[1416px] flex-col justify-between">
          <p className="flex items-center gap-2 text-[10px] tracking-[.18em]"><HomeIcon className="h-3 w-3" /> Operations</p>
          <h1 className="text-[2.8rem] font-light tracking-[-.06em] lg:text-[5rem]">Operations</h1>
        </div>
      </section>

      <section className="px-4 pb-12 pt-9 lg:px-12 lg:pb-24 lg:pt-20">
        <div className="mx-auto max-w-[32.5rem] lg:max-w-[1416px]">
          <div className="text-center">
            <p className="text-[10px] uppercase tracking-[.3em] text-[#e43b2e] lg:text-xs">An integrated energy ecosystem</p>
            <h2 className="mt-3 text-2xl font-light leading-[.9] tracking-[-.06em] text-black lg:mt-7 lg:text-6xl">Connected capabilities.<br />One system.</h2>
          </div>
          <OperationsStack />
        </div>
      </section>

      <section className="px-5 pb-32 lg:pb-24">
        <div className="mx-auto max-w-[32.5rem] lg:grid lg:max-w-[58rem] lg:grid-cols-[.85fr_1.15fr] lg:gap-12">
          <h2 className="text-xl font-light leading-7 text-[#555]">Our strength lies in integration. Each part of our business is designed to work with the other, enabling efficiency, resilience, and scale across markets.</h2>
          <div className="mt-4 space-y-3 text-sm leading-6 text-[#777] lg:mt-0">
            <p>From exploration to distribution to power, our integrated businesses adapt across markets and create enduring value.</p>
            <p>Decades of experience. Operational discipline. A commitment to bringing energy to life responsibly.</p>
          </div>
        </div>
      </section>

      <section className="overflow-hidden px-5 pb-20 lg:pb-28">
        <div className="mx-auto flex max-w-[1416px] snap-x gap-2 overflow-x-auto pb-4 lg:gap-6">
          {related.map(([color, title, text, href]) => (
            <Link className="focus-ring pressable group w-[10.3rem] shrink-0 snap-start rounded-[1.1rem] lg:w-[28rem] lg:rounded-[3rem]" href={href} key={title}>
              <div className="h-[10.3rem] rounded-[1.1rem] shadow-[inset_0_1px_0_rgba(255,255,255,.12)] transition-transform duration-300 group-hover:-translate-y-1 lg:h-[28rem] lg:rounded-[3rem]" style={{ backgroundColor: color }} />
              <div className="px-2 py-3 lg:px-6 lg:py-5">
                <h2 className="text-xs font-light text-[#555] underline-offset-4 group-hover:underline lg:text-3xl">{title}</h2>
                <p className="mt-1 text-xs leading-5 text-[#737373] lg:mt-3 lg:text-base lg:leading-6">{text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
