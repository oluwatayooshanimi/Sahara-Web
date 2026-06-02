"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRightIcon } from "./icons";

const slides = [
  {
    label: "Infrastructure",
    image: "/IMAGE/Homepage Hero/Homepage 2.jpg",
  },
  {
    label: "Power",
    image: "/IMAGE/Homepage Hero/HOMEPAGE 3.jpg",
  },
  {
    label: "Energy Transition",
    image: "/IMAGE/Homepage Hero/Homepage.jpg",
  },
];

const rotationDelay = 6000;

export function HomeHeroSlider() {
  const [activeIndex, setActiveIndex] = useState(2);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, rotationDelay);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="home-hero relative flex min-h-[672px] items-end overflow-hidden px-5 pb-14 pt-36 text-white sm:px-8 lg:px-12">
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <img
            alt=""
            aria-hidden={activeIndex !== index}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 motion-reduce:transition-none ${activeIndex === index ? "opacity-100" : "opacity-0"}`}
            key={slide.label}
            src={slide.image}
          />
        ))}
      </div>
      <div className="relative z-10 mx-auto grid w-full max-w-[1344px] gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="anim-fade-in text-xs font-semibold uppercase tracking-[0.28em]" style={{ animationDelay: "0.1s" }}>Bringing Energy to Life</p>
          <h1 className="anim-fade-up mt-3 max-w-xl text-5xl font-light leading-[1.04] sm:text-6xl" style={{ animationDelay: "0.25s" }}>Powering Africa&apos;s energy transition — responsibly.</h1>
          <Link href="/about" className="anim-fade-up focus-ring pressable glass-edge mt-5 inline-flex items-center gap-3 rounded-xl bg-white/15 px-4 py-3 text-sm backdrop-blur-md hover:bg-white/25" style={{ animationDelay: "0.45s" }}>Learn More <ArrowRightIcon className="h-4 w-4" /></Link>
        </div>
        <div className="hidden w-52 gap-1 text-[10px] uppercase tracking-[.14em] md:grid" role="tablist" aria-label="Homepage hero images">
          {slides.map((slide, index) => (
            <button
              aria-selected={activeIndex === index}
              className={`focus-ring pressable rounded-lg px-4 py-3 text-left transition-colors ${activeIndex === index ? "bg-white/85 text-[#444]" : "bg-white/35 text-white/75 hover:bg-white/45 hover:text-white"}`}
              key={slide.label}
              onClick={() => setActiveIndex(index)}
              role="tab"
              type="button"
            >
              {slide.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
