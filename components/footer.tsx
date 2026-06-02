"use client";

import Link from "next/link";
import { operations, reports } from "@/data/site";
import { ArrowDownIcon } from "./icons";

export function Footer() {
  return <OperationsFooter />;
}

function OperationsFooter() {
  return (
    <footer className="bg-[radial-gradient(circle_at_70%_18%,#e8941d,#d41639_48%,#f05a22)] px-5 py-7 text-white">
      <div className="mx-auto max-w-[1344px]">
        <section className="grid gap-6 md:grid-cols-[.9fr_1.1fr]">
          <div><p className="text-[10px] uppercase tracking-[.25em]">Reports</p><h2 className="mt-2 max-w-xs text-2xl font-light leading-6">Reports &amp; statements</h2><p className="mt-2 max-w-xs text-xs leading-5 text-white/90">Sustainability across the globe.</p><Link className="focus-ring pressable mt-4 inline-flex rounded-md bg-[#181818] px-5 py-3 text-xs hover:bg-[#262626]" href="/newsroom">See all Reports</Link></div>
          <div className="glass-edge self-end overflow-hidden rounded-2xl bg-[#421d19]/35">{reports.map(report => <Link className="focus-ring pressable flex items-center justify-between border-b border-white/20 px-4 py-3 text-xs last:border-0 hover:bg-[#411b18]/25" href="/newsroom" key={report}><span>{report}</span><ArrowDownIcon className="h-4 w-4" /></Link>)}</div>
        </section>
        <section className="mt-5 rounded-xl bg-white p-5 text-[#555]">
          <div className="grid gap-5 md:grid-cols-[1fr_1fr] md:items-start"><p className="text-2xl leading-tight text-[#e15046]">Bringing energy to life <span className="text-[#68A53D]">responsibly.</span></p><form className="grid grid-cols-[1fr_auto] overflow-hidden rounded-full border border-[#ddd] text-xs text-[#737373]" onSubmit={(event) => event.preventDefault()}><label className="sr-only" htmlFor="operations-footer-email">Email address</label><input id="operations-footer-email" type="email" required placeholder="Sign up for our newsletter" className="min-w-0 px-3 py-2 outline-none" /><button className="focus-ring pressable min-h-11 px-4" aria-label="Subscribe to newsletter"><span className="block h-2 w-2 rounded-full bg-[#e43e32]" /></button></form></div>
          <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4"><FooterColumn compact label="Links" items={["About","Sustainability","Foundation","Careers","Contact"]} /><FooterColumn compact label="Operations" items={operations.map(item => item.name)} /><FooterColumn compact label="Social" items={["Facebook","Instagram","LinkedIn"]} /><FooterColumn compact label="Staff" items={["Staff Portal","Staff Email"]} /></div>
          <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end"><p className="max-w-xs text-[11px] leading-4 text-[#737373]">We are a global energy and infrastructure group with a singular focus: powering progress sustainably.</p><img src="/IMAGE/SAHARA NAME.svg" alt="Sahara" width="651.1" height="98.47" className="ml-auto h-auto w-full max-w-[651.1px] object-contain object-right sm:h-[98.47px] sm:w-[651.1px]" /></div>
        </section>
      </div>
    </footer>
  );
}

function FooterColumn({ label, items, compact = false }: { label: string; items: string[]; compact?: boolean }) {
  return <div><p className={`${compact ? "text-[10px]" : "text-[11px]"} uppercase tracking-[.28em] text-[#b34a43]`}>{label}</p><div className={`${compact ? "mt-3 gap-2 text-[11px]" : "mt-4 gap-3 text-sm"} grid`}>{items.map(item => {
    const href = footerHref(item);
    return href ? <Link className="focus-ring rounded-sm hover:underline" href={href} key={item}>{item}</Link> : <span key={item}>{item}</span>;
  })}</div></div>;
}

function footerHref(item: string) {
  if (operations.some(operation => operation.name === item)) return "/operations";
  return {
    About: "/about",
    Sustainability: "/sustainability",
    Foundation: "/sustainability",
    Contact: "/contact",
  }[item];
}
