"use client";

import { useState } from "react";
import { operations } from "@/data/site";
import { ArrowRightIcon } from "./icons";

const layers = [
  { name: "Downstream", color: "#181818" },
  { name: "Midstream", color: "#d6332f" },
  { name: "Upstream", color: "#f34a20" },
  { name: "Power", color: "#fb8019" },
  { name: "Infrastructure", color: "#ffb817" },
];

export function OperationsStack() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="mt-7 pb-6 lg:mt-12 lg:pb-12" onMouseLeave={() => setActive(null)}>
      {layers.map((layer, index) => {
        const item = operations.find((operation) => operation.name === layer.name)!;
        const expanded = active === layer.name;
        return (
          <button
            type="button"
            id={layer.name.toLowerCase()}
            key={layer.name}
            onClick={() => setActive(expanded ? null : layer.name)}
            onFocus={() => setActive(layer.name)}
            onMouseEnter={() => setActive(layer.name)}
            className={`relative block w-full rounded-[1.35rem] text-left text-white shadow-[0_-1px_0_rgba(255,255,255,.16)] outline-none transition-transform duration-300 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white lg:rounded-[3rem] ${index ? "-mt-4 lg:-mt-11" : ""}`}
            style={{ backgroundColor: layer.color, zIndex: expanded ? 20 : index + 1 }}
            aria-expanded={expanded}
            aria-controls={`operation-${layer.name.toLowerCase()}`}
          >
            <span className="block px-5 py-4 lg:px-12 lg:py-7">
              <span className="block text-xl font-light tracking-[-.03em] lg:text-5xl">{layer.name}</span>
              <span className="mt-2 block text-xs text-white/90 lg:mt-4 lg:text-base">How we work {layer.name.toLowerCase()}</span>
            </span>
            <span id={`operation-${layer.name.toLowerCase()}`} className={`grid transition-[grid-template-rows] duration-300 ease-out ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <span className="overflow-hidden">
                <span className="grid gap-5 px-5 pb-5 lg:min-h-[25rem] lg:grid-cols-[1fr_22rem] lg:gap-10 lg:px-12 lg:pb-12">
                  <span className="flex flex-col justify-between gap-8">
                    <span>
                      <span className="block max-w-3xl text-sm leading-6 text-white/90 lg:text-lg lg:leading-8">{item.detail}</span>
                      <span className="mt-6 grid gap-4 sm:grid-cols-3 lg:mt-9">
                        {item.milestones.map(([value, label]) => (
                          <span className="border-t border-white/50 pt-3" key={label}>
                            <span className="block text-xl font-light tracking-[-.04em] lg:text-3xl">{value}</span>
                            <span className="mt-1 block text-[11px] leading-4 text-white/80 lg:text-xs">{label}</span>
                          </span>
                        ))}
                      </span>
                    </span>
                    <span aria-hidden="true" className="mt-8 inline-flex h-11 w-16 items-center justify-center rounded-full border border-white/70 lg:h-14 lg:w-24"><ArrowRightIcon className="h-5 w-5" /></span>
                  </span>
                  <img src={item.image} alt="" loading="lazy" decoding="async" className="aspect-square w-full self-end rounded-[1.2rem] object-cover lg:rounded-[2rem]" />
                </span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
