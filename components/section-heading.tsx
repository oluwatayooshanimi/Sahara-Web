export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#b34a43]">{eyebrow}</p>
      <h2 className="mt-5 text-balance text-3xl font-light leading-tight text-[#555] sm:text-[2.5rem]">{title}</h2>
      {text && <p className="mt-5 max-w-2xl text-base leading-8 text-[#747474]">{text}</p>}
    </div>
  );
}
