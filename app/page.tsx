import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { publicImages, timeline } from "@/data/site";
import { ArrowRightIcon } from "@/components/icons";
import { HomeHeroSlider } from "@/components/home-hero-slider";
import { HomeOperationsAccordion } from "@/components/home-operations-accordion";
import { AnimateIn } from "@/components/animate-in";
import { HomeNewsShowcase } from "@/components/home-news-showcase";

const stories = [
  {
    quote: "Working at Sahara has been exciting and insightful — my growth has been met with overwhelming support. I've found a family here.",
    name: "Damilola Jibunoh",
    role: "Sahara Energy International, Geneva",
    image: "/IMAGE/sahara-people.jpg",
  },
  {
    quote: "Sahara gave me an exceptional opportunity to grow, expand my knowledge, and develop new skills. Thank you Sahara Family!",
    name: "Alina Spada",
    role: "Sahara, Geneva",
    image: "/IMAGE/team-office.jpg",
  },
  {
    quote: "Walking in on my first day, the sense of togetherness was immediate — everyone knew each other and the welcome was genuine.",
    name: "Ishaan Sokhi",
    role: "Sahara Energy Resources DMCC, Dubai",
    image: "/IMAGE/team-global.png",
  },
  {
    quote: "The culture here encourages ownership. You are trusted to solve problems, learn quickly, and keep raising the standard.",
    name: "Nkechi Opara",
    role: "Sahara Power Group, Lagos",
    image: "/IMAGE/leadership.jpg",
  },
  {
    quote: "Every project reminds me that energy is ultimately about people — the teams we build and the communities we serve.",
    name: "Femi Adebayo",
    role: "Sahara Foundation",
    image: "/IMAGE/community.jpg",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHeroSlider />

      <section className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1344px]">
          <AnimateIn><SectionHeading eyebrow="We are Sahara" title="Rooted in Africa. Built globally." /></AnimateIn>
          <AnimateIn delay={100}><HomeOperationsAccordion /></AnimateIn>
        </div>
      </section>

      <section className="history-wave relative z-10 bg-white px-5 pb-32 pt-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1344px]">
          <AnimateIn as="p" className="text-[11px] font-semibold uppercase tracking-[.28em] text-[#b34a43]">History</AnimateIn>
          <AnimateIn as="h2" delay={80} className="mt-5 max-w-lg text-3xl font-light leading-tight text-[#555]">Three decades of innovation.</AnimateIn>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((item, index) => (
              <article
                className="group min-h-[430px]"
                key={item.year}
                style={{ perspective: "1000px" }}
              >
                <div className="relative h-full min-h-[430px] transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  <div className={`absolute inset-0 flex flex-col overflow-hidden rounded-[2.25rem] p-7 [backface-visibility:hidden] ${index === 1 ? "bg-[#CE3732]" : "bg-[#f7f7f7]"}`}>
                    {index === 1 && (
                      <img src={publicImages.infrastructure} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-overlay" />
                    )}
                    <p className={`relative z-10 font-mono text-sm font-semibold uppercase tracking-[.18em] ${index === 1 ? "text-white" : "text-[#555]"}`}>{item.year}</p>
                    <div className={`relative z-10 mt-6 w-px flex-1 ${index === 1 ? "bg-white/45" : "bg-[#d65c52]"}`} />
                    <div className="relative z-10 mt-5">
                      <h3 className={`text-3xl font-light leading-tight ${index === 1 ? "text-white" : "text-[#5f5f5f]"}`}>{item.title}</h3>
                      <p className={`mt-4 text-sm leading-6 ${index === 1 ? "text-white/72" : "text-[#777]"}`}>{item.text}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-[2.25rem] bg-[#CE3732] p-8 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <p className="text-7xl font-black italic leading-none tracking-tighter text-white/18">{item.year}</p>
                    <h3 className="mt-6 text-3xl font-light leading-tight text-white">{item.title}</h3>
                    <div className="mt-6 h-px w-16 bg-white/40" />
                    <p className="mt-6 text-sm leading-6 text-white/72">{item.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="-mt-20 bg-[#c64237] px-5 pb-28 pt-40 text-white sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1344px]">
          <AnimateIn as="p" className="text-[11px] font-semibold uppercase tracking-[.28em]">sahara 30</AnimateIn>
          <AnimateIn as="h2" delay={100} animation="slide-left" className="mt-5 max-w-xl text-4xl font-light leading-tight">Breaking ground since 1996.</AnimateIn>
        </div>
      </section>

      <section className="relative flex min-h-[846px] items-center overflow-hidden px-5 py-20 text-white sm:px-8 lg:px-12">
        <img src="/IMAGE/community.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#181818]/75 via-[#181818]/35 to-[#181818]/15" />
        <div className="absolute inset-0 bg-[#ef4b2b]/15 mix-blend-multiply" />
        <div className="relative mx-auto w-full max-w-[1344px]">
          <AnimateIn as="p" className="text-[11px] font-semibold uppercase tracking-[.28em]">Sahara Foundation</AnimateIn>
          <AnimateIn as="h2" delay={80} className="mt-7 max-w-sm text-6xl font-light leading-[.95]">Building Sustainable Societies</AnimateIn>
          <AnimateIn delay={180} animation="fade-in" className="mt-7 max-w-sm text-2xl font-light leading-8 text-white/90">The Sahara Group Foundation channels our commitment to communities — driving sustainable impact across Africa.</AnimateIn>
          <AnimateIn delay={300} animation="fade-in"><Link href="/sustainability" aria-label="Explore sustainability" className="focus-ring pressable mt-7 inline-flex rounded-xl bg-gradient-to-r from-[#ff4400] to-[#e70d0d] px-5 py-4"><ArrowRightIcon className="h-5 w-5" /></Link></AnimateIn>
        </div>
      </section>

      <section className="bg-[#faf6f2] px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1344px]">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[.28em] text-[#c64237]">Newsroom</p>
              <h2 className="mt-3 text-4xl font-light tracking-[-0.04em] text-[#4f4f4f] sm:text-6xl">Latest from Sahara</h2>
            </div>
            <Link href="/newsroom" className="focus-ring pressable inline-flex items-center gap-2 rounded-full border border-[#d9c9c0] bg-white px-5 py-3 text-sm text-[#555] hover:border-[#c64237] hover:text-[#c64237]">
              View all updates <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <HomeNewsShowcase />
        </div>
      </section>

      <section className="overflow-hidden bg-[#fcebea] px-5 py-20 text-[#4f4f4f] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1344px]">
          <div className="grid gap-6 lg:grid-cols-[.78fr_1fr] lg:items-end">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[.28em] text-[#c64237]">People & Culture</p>
              <h2 className="mt-3 text-4xl font-light tracking-[-0.04em] text-[#4f4f4f] sm:text-6xl">My Sahara Story</h2>
            </div>
            <p className="max-w-2xl text-base font-light leading-7 text-[#6f6f6f] lg:justify-self-end">
              Stories from the people building Sahara across markets, disciplines, and generations.
            </p>
          </div>
          <div className="-mx-5 mt-12 flex snap-x gap-4 overflow-x-auto px-5 pb-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
            {stories.map(({ quote, name, role, image }) => (
              <article className="group flex min-h-[520px] w-[19rem] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_50px_rgba(198,66,55,.08)] sm:w-[23rem]" key={name}>
                <div className="overflow-hidden bg-[#eadfda]">
                  <img src={image} alt="" className="h-[320px] w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-base font-light leading-7 text-[#555]">{quote}</p>
                    <div className="mt-6 h-px w-12 bg-[#c64237]" />
                  </div>
                  <div className="mt-5">
                    <p className="text-sm font-semibold text-[#333]">{name}</p>
                    <p className="mt-1 text-xs leading-5 text-[#777]">{role}</p>
                  </div>
                </div>
              </article>
            ))}
            <Link className="focus-ring pressable flex min-h-[520px] w-[19rem] shrink-0 snap-start flex-col justify-between rounded-[1.75rem] border border-[#c64237]/15 bg-white p-7 text-[#4f4f4f] shadow-[0_18px_50px_rgba(198,66,55,.08)] hover:-translate-y-1 hover:border-[#c64237]/35 sm:w-[23rem]" href="/about">
              <span className="text-sm uppercase tracking-[.22em] text-current/60">Explore</span>
              <span className="text-4xl font-light leading-tight">See more Sahara stories</span>
              <span className="inline-flex items-center gap-2 self-start rounded-full bg-gradient-to-r from-[#ff4400] to-[#e70d0d] px-5 py-3 text-sm text-white">About Sahara <ArrowRightIcon className="h-4 w-4" /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
