import Link from "next/link";
import { NewsGrid } from "@/components/news-grid";
import { SectionHeading } from "@/components/section-heading";
import { timeline } from "@/data/site";
import { ArrowRightIcon } from "@/components/icons";
import { HomeHeroSlider } from "@/components/home-hero-slider";
import { HomeOperationsAccordion } from "@/components/home-operations-accordion";
import { AnimateIn, StaggerIn } from "@/components/animate-in";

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
          <StaggerIn className="mt-12 grid gap-8 md:grid-cols-4">
            {timeline.map((item) => <article className="px-6" key={item.year}><p className="text-xs font-semibold tracking-[.18em] text-[#555]">{item.year}</p><div className="mt-3 h-44 border-l-2 border-[#d65c52]" /><h3 className="mt-2 text-2xl font-light text-[#555]">{item.title}</h3><p className="mt-2 text-xs leading-5 text-[#777]">{item.text}</p></article>)}
          </StaggerIn>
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

      <section className="border-b-4 border-[#e59da1] px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1344px]">
          <AnimateIn as="h2" className="text-3xl font-light text-[#555]">Latest from Sahara</AnimateIn>
          <AnimateIn delay={100} className="mt-10"><NewsGrid /></AnimateIn>
        </div>
      </section>

      <section className="overflow-hidden px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1344px]">
          <AnimateIn as="h2" className="text-4xl font-light text-[#666]">My Sahara Story</AnimateIn>
          <StaggerIn className="-mx-5 mt-10 flex snap-x gap-4 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
            {stories.map(({ quote, name, role, image }) => (
              <article className="relative flex min-h-[430px] w-[19rem] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-b-[2rem] bg-[#929292] p-6 text-white sm:w-[22rem]" key={name}>
                <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-[#181818]/10 to-[#181818]/82" />
                <div className="relative">
                  <p className="text-lg font-light leading-6">{quote}</p>
                  <p className="mt-4 text-sm font-medium">{name}</p>
                  <p className="mt-1 text-xs text-white/78">{role}</p>
                </div>
              </article>
            ))}
            <Link className="focus-ring pressable flex min-h-[430px] w-[19rem] shrink-0 snap-start flex-col justify-center rounded-b-[2rem] bg-[#f3f3f3] p-7 text-[#555] sm:w-[22rem]" href="/about"><span className="text-3xl font-light">See all Stories</span><span className="mt-6 inline-flex items-center gap-2 self-start rounded-xl bg-gradient-to-r from-[#ff4400] to-[#e70d0d] px-5 py-4 text-white">Explore <ArrowRightIcon className="h-4 w-4" /></span></Link>
          </StaggerIn>
        </div>
      </section>
    </>
  );
}
