"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="border-l-4 border-[#b34a43] bg-[#f2f2f2] p-7" role="status">
        <h2 className="text-3xl font-light text-[#555]">Thank you for reaching out.</h2>
        <p className="mt-3 text-sm leading-7 text-[#777]">Our team will review your message and route it to the right contact.</p>
      </div>
    );
  }

  return (
    <form className="grid gap-5 bg-[#f2f2f2] p-6 sm:p-8" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-[#555]">Name<input required name="name" className="focus-ring rounded-none border border-black/10 bg-white px-4 py-3" /></label>
        <label className="grid gap-2 text-sm text-[#555]">Email<input required type="email" name="email" className="focus-ring rounded-none border border-black/10 bg-white px-4 py-3" /></label>
      </div>
      <label className="grid gap-2 text-sm text-[#555]">Subject<input required name="subject" className="focus-ring rounded-none border border-black/10 bg-white px-4 py-3" /></label>
      <label className="grid gap-2 text-sm text-[#555]">Message<textarea required name="message" rows={5} className="focus-ring resize-y rounded-none border border-black/10 bg-white px-4 py-3" /></label>
      <button className="focus-ring mt-2 justify-self-start rounded-xl bg-gradient-to-r from-[#ee3a24] to-[#bd1e20] px-6 py-4 text-xs uppercase tracking-[0.2em] text-white transition hover:opacity-85 active:translate-y-px">Send enquiry</button>
    </form>
  );
}
