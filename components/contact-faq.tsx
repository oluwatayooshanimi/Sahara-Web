"use client";

import { useState } from "react";
import { publicImages } from "@/data/site";
import { PlayIcon } from "./icons";

const faqs = [
  { question: "What is Sahara?", answer: "We were founded on a conviction: that an African company could compete globally, build boldly, and lead responsibly. That conviction remains unchanged." },
  { question: "What businesses do you do?", answer: "Our connected capabilities span upstream, midstream, downstream, power, and infrastructure businesses." },
  { question: "What's Asharami?", answer: "Asharami is part of Sahara Group's energy business portfolio, supporting the delivery of responsible energy solutions across markets." },
  { question: "Where do investors go?", answer: "For investor and corporate enquiries, contact our team through sahara@sahara-group.com." },
  { question: "How can I join Sahara?", answer: "Career opportunities are published through Sahara Group's official recruitment channels as roles become available." },
  { question: "Can I get updates on the company?", answer: "Corporate news, statements, and reports are published in our newsroom and reports sections." },
  { question: "Can I volunteer for the foundation?", answer: "Foundation opportunities are announced through Sahara Group's official channels and community programmes." },
  { question: "Why Sahara?", answer: "We combine local relevance, global reach, and a commitment to bringing energy to life responsibly." },
];

export function ContactFaq() {
  const [active, setActive] = useState(0);
  const selected = faqs[active];

  return (
    <section className="bg-[#e7e7e7] px-5 py-12 sm:px-8 lg:px-11 lg:py-16">
      <div className="mx-auto max-w-[1416px]">
        <h2 className="text-4xl font-light tracking-[-.06em] text-black/75 lg:text-6xl">Frequently Asked Questions</h2>
        <div className="mt-9 grid gap-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-16">
          <div>
            {faqs.map((faq, index) => (
              <button type="button" className={`focus-ring pressable block min-h-12 w-full rounded-xl border-t border-[#ec4d27] px-3 py-3 text-left text-base font-light text-black/75 lg:text-xl ${active === index ? "border-transparent bg-[#fdb615]" : "hover:bg-white/50"}`} aria-pressed={active === index} key={faq.question} onClick={() => setActive(index)}>
                {faq.question}
              </button>
            ))}
          </div>
          <article className="rounded-2xl bg-white p-5 lg:p-7">
            <h3 className="text-3xl font-light tracking-[-.06em] text-black/75 lg:text-4xl">{selected.question}</h3>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-black/70 lg:text-base">{selected.answer}</p>
            <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-xl bg-[#ee2f24]">
              <img src={publicImages.foundation} alt="" className="h-full w-full object-cover opacity-75 mix-blend-multiply" />
              <span aria-hidden="true" className="glass-edge absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl bg-[#181818]/55 text-white"><PlayIcon className="h-5 w-5" /></span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
