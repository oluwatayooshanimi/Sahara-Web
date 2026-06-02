"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "What is Sahara Group?",
    a: "Sahara Group is a leading international energy and infrastructure conglomerate with operations across Africa, the Middle East, Europe, and Asia. Founded in 1996 with one conviction: an African company can compete globally, build boldly, and lead responsibly.",
  },
  {
    q: "What businesses does Sahara operate?",
    a: "We operate across five integrated sectors — Upstream (E&P), Midstream (crude and products trading), Downstream (distribution), Power (generation and distribution), and Infrastructure. Our connected model lets each business strengthen the others.",
  },
  {
    q: "What is Asharami?",
    a: "Asharami is Sahara's downstream brand covering petroleum marketing, distribution, storage, and aviation fuelling across Africa. Asharami Synergy was the first indigenous aviation fuel company to receive IATA certification in Nigeria.",
  },
  {
    q: "How can I join Sahara?",
    a: "Explore current vacancies on our Careers page or apply through our Sahara Talent Programmes for graduates. We have nearly 6,000 professionals from 50+ nationalities — there's room for driven individuals who share our spirit.",
  },
  {
    q: "How does Sahara approach sustainability?",
    a: "Sustainability is embedded in how we operate — from minimising environmental impact and aligning with the UN SDGs to community investment through Sahara Group Foundation. Our ESG strategy is published in our annual Sustainability Report.",
  },
  {
    q: "Where can I find investor information?",
    a: "Investor enquiries can be directed to sahara@sahara-group.com. Our annual reports and sustainability disclosures are available for download on this site.",
  },
];

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="overflow-hidden rounded-[2rem] bg-white">
      {FAQS.map((faq, index) => (
        <div className="border-b border-[#ef5e37]/35 last:border-0" key={faq.q}>
          <button
            aria-expanded={open === index}
            className="focus-ring pressable flex w-full items-center justify-between gap-5 rounded-sm px-6 py-6 text-left sm:px-12"
            onClick={() => setOpen(open === index ? null : index)}
            type="button"
          >
            <span className="max-w-[1160px] text-lg font-light leading-7 text-[#666] sm:text-2xl">{faq.q}</span>
            <span aria-hidden="true" className={`shrink-0 text-2xl text-[#ef5e37] transition-transform ${open === index ? "rotate-45" : ""}`}>+</span>
          </button>
          {open === index && <p className="max-w-5xl px-6 pb-7 text-sm leading-6 text-[#888] sm:px-12">{faq.a}</p>}
        </div>
      ))}
    </div>
  );
}
