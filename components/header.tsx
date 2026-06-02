"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { ChevronDownIcon, CloseIcon, GlobeIcon, MenuIcon, SearchIcon } from "./icons";
import { navigation, operations } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(operations[0]);
  const [scrolled, setScrolled] = useState(false);
  const lightHeader = pathname === "/operations" || pathname === "/contact";
  const solidHeader = lightHeader || scrolled;

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 28);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,color] duration-300 ${solidHeader ? "bg-white/95 text-[#e73b29] shadow-[0_8px_24px_-20px_rgba(54,22,16,.7)] backdrop-blur-lg" : "text-white"}`}>
      <div className="mx-auto flex max-w-[1380px] items-start justify-between px-5 py-5 sm:px-8 lg:px-11">
        <Logo light={!solidHeader} accent={solidHeader} />
        <div className="hidden min-w-[38rem] lg:block">
          <div className={`flex justify-end gap-5 border-b pb-2 text-[10px] uppercase tracking-[.22em] ${solidHeader ? "border-[#e73b29]/25 text-[#e73b29]" : "border-white/30 text-white/80"}`}>
            <span>Careers</span><span>Foundation</span><span>Media</span><span>FAQs</span><GlobeIcon className="h-3.5 w-3.5" /><SearchIcon className="h-3.5 w-3.5" />
          </div>
          <nav aria-label="Primary navigation" className="flex justify-end gap-7 pt-3">
            {navigation.map((item) => (
              item.label === "Operations" ? (
                <span className="group/operations relative" key={item.href}>
                  <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={`focus-ring rounded-sm text-sm transition ${solidHeader ? pathname === item.href ? "font-medium text-[#b21f18]" : "text-[#e73b29] hover:text-[#b21f18]" : pathname === item.href ? "text-white" : "text-white/80 hover:text-white"}`}>
                    {item.label}<ChevronDownIcon className="ml-1 inline-block h-4 w-4" />
                  </Link>
                  <OperationsMenu preview={preview} setPreview={setPreview} lightHeader={solidHeader} />
                </span>
              ) : (
                <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={`focus-ring rounded-sm text-sm transition ${solidHeader ? pathname === item.href ? "font-medium text-[#b21f18]" : "text-[#e73b29] hover:text-[#b21f18]" : pathname === item.href ? "text-white" : "text-white/80 hover:text-white"}`}>
                  {item.label}
                </Link>
              )
            ))}
          </nav>
        </div>
        <button
          type="button"
          className={`focus-ring grid h-11 w-11 place-items-center border lg:hidden ${solidHeader ? "border-[#e73b29]/50" : "border-white/40"}`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className={`border-t px-5 py-5 lg:hidden ${solidHeader ? "border-[#e73b29]/15 bg-white" : "border-white/15 bg-[#202020]/95"}`}>
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`focus-ring block rounded-sm border-b py-4 text-xs uppercase tracking-[0.18em] ${solidHeader ? "border-[#e73b29]/15 text-[#d73326]" : "border-white/10 text-white"}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function OperationsMenu({ preview, setPreview, lightHeader }: { preview: (typeof operations)[number]; setPreview: (operation: (typeof operations)[number]) => void; lightHeader: boolean }) {
  return (
    <span className="pointer-events-none invisible absolute right-0 top-full z-50 block w-[19rem] translate-y-2 pt-6 opacity-0 transition-[opacity,transform] duration-200 group-hover/operations:pointer-events-auto group-hover/operations:visible group-hover/operations:translate-y-0 group-hover/operations:opacity-100 group-focus-within/operations:pointer-events-auto group-focus-within/operations:visible group-focus-within/operations:translate-y-0 group-focus-within/operations:opacity-100">
      <span className={`glass-edge block overflow-hidden rounded-[1.5rem] border p-2 shadow-[0_18px_48px_-22px_rgba(44,18,12,.7)] backdrop-blur-xl ${lightHeader ? "border-black/10 bg-white/95 text-[#4a2119]" : "border-white/10 bg-[#381911]/80 text-white"}`}>
        {operations.map((operation) => (
          <Link className={`focus-ring block border-b px-2 py-2.5 text-sm last:border-0 ${lightHeader ? "border-[#e73b29]/25 hover:text-[#b21f18]" : "border-white/65 text-white hover:text-[#f3aa7b]"}`} href={`/operations#${operation.name.toLowerCase()}`} key={operation.name} onFocus={() => setPreview(operation)} onMouseEnter={() => setPreview(operation)}>
            {operation.name}
          </Link>
        ))}
      </span>
      <span className={`glass-edge mt-2 grid grid-cols-[1fr_5rem] gap-3 rounded-[1.5rem] border p-3 shadow-[0_18px_48px_-22px_rgba(44,18,12,.7)] ${lightHeader ? "border-black/10 bg-white text-[#333]" : "border-white/10 bg-[#181818]/90 text-white"}`}>
        <span>
          <span className="block text-[10px] font-semibold uppercase tracking-[.26em] text-[#f5821f]">Operations</span>
          <span className="mt-2 block text-xs leading-5">{preview.summary}</span>
        </span>
        <img src={preview.image} alt="" className="aspect-square w-full rounded-xl object-cover" />
      </span>
    </span>
  );
}
