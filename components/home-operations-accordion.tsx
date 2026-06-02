"use client";

import Link from "next/link";
import { useState } from "react";
import { operations } from "@/data/site";

const operationImages: Record<string, string> = {
  Upstream: "/IMAGE/Homepage Operations/upstream.jpg",
  Midstream: "/IMAGE/Homepage Operations/midstream.jpg",
  Downstream: "/IMAGE/Homepage Operations/downstream.jpg",
  Power: "/IMAGE/Homepage Operations/power.jpg",
  Infrastructure: "/IMAGE/Homepage Operations/infrastructure.jpg",
};

export function HomeOperationsAccordion() {
  const [active, setActive] = useState("Upstream");

  return (
    <div className="relative mt-10 min-h-[620px] overflow-hidden rounded-[2.25rem] bg-[#8f8f8f] text-white">
      <div className="absolute inset-0">
        {operations.map((item) => (
          <img
            alt=""
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 motion-reduce:transition-none ${active === item.name ? "opacity-100" : "opacity-0"}`}
            key={item.name}
            loading="lazy"
            src={operationImages[item.name]}
          />
        ))}
        <div className="absolute inset-0 bg-[#181818]/55" />
      </div>
      <div className="relative flex min-h-[620px] flex-col md:flex-row">
        {operations.map((item, index) => {
          const expanded = active === item.name;

          return (
            <article
              className={`group relative flex-1 overflow-hidden border-white/40 transition-colors duration-300 ${index ? "border-t md:border-l md:border-t-0" : ""} ${expanded ? "min-h-[18rem] bg-[#181818]/20" : "min-h-[8rem] bg-[#181818]/55 hover:bg-[#181818]/35"} md:min-h-[620px]`}
              key={item.name}
              onFocusCapture={() => setActive(item.name)}
              onMouseEnter={() => setActive(item.name)}
            >
              <button
                aria-expanded={expanded}
                aria-label={`Show ${item.name} image`}
                className="focus-ring absolute inset-0 z-10 w-full rounded-sm"
                onClick={() => setActive(item.name)}
                type="button"
              />
              <div className="pointer-events-none relative z-10 flex h-full min-h-[inherit] flex-col justify-between p-5 md:p-7">
                <div>
                  <h3 className="text-xl font-light md:text-2xl">{item.name}</h3>
                  <p className={`mt-2 text-xs leading-4 text-white/85 transition-opacity duration-300 md:text-sm md:leading-5 ${expanded ? "opacity-100" : "opacity-65"}`}>{item.summary}</p>
                </div>
                <Link
                  className="focus-ring pointer-events-auto relative z-20 self-start rounded-sm text-sm underline underline-offset-2"
                  href="/operations"
                  onClick={(event) => event.stopPropagation()}
                >
                  Learn More
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
