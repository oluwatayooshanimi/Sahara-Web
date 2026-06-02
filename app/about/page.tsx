import type { Metadata } from "next";
import { publicImages, timeline } from "@/data/site";
import { VideoButton } from "./VideoButton";
import { GlobeSection } from "./GlobeSection";
import { ArrowRightIcon } from "@/components/icons";
import { AnimateIn, StaggerIn } from "@/components/animate-in";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Sahara Group's purpose, values, and story.",
};

const YOUTUBE_ID = "LbBFbFuSij4";
const YOUTUBE_THUMB = `https://img.youtube.com/vi/${YOUTUBE_ID}/hqdefault.jpg`;

function StarIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2l2.5 5.1L20 8.1l-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.9L12 2z"
        fill={color}
        stroke={color}
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const corePractices = [
  { label: "Creating and Sustaining Networks", color: "#F5821F" },
  { label: "Leadership and Trust", color: "#EE2F24" },
  { label: "Fun in Efficiency", color: "#FDB615" },
  { label: "Teamwork", color: "#F5821F" },
  { label: "Endless Possibilities", color: "#EE2F24" },
  { label: "Continuous Learning", color: "#F5821F" },
  { label: "Building for Tomorrow", color: "#F5821F" },
  { label: "Integrity", color: "#EE2F24" },
  { label: "Innovation", color: "#F5821F" },
  { label: "Accountability", color: "#FDB615" },
];

const moreAboutCards = [
  {
    title: "Our Leadership & Governance",
    subtitle: "We lead with accountability and transparency.",
    bg: "#181818",
    image: "/IMAGE/leadership.jpg",
    blend: "mix-blend-screen opacity-50",
  },
  {
    title: "Our Global Footprint",
    subtitle: "A global presence with local relevance.",
    bg: "#EE2F24",
    image: "/IMAGE/team-global.png",
    blend: "mix-blend-luminosity opacity-55",
  },
  {
    title: "The Journey So Far",
    subtitle: "Deliberate choices. Disciplined execution.",
    bg: "#EC4D27",
    image: "/IMAGE/drone-aerial.jpg",
    blend: "mix-blend-luminosity opacity-55",
  },
  {
    title: "Beyond energy demands",
    subtitle: "",
    bg: "#FDB615",
    image: "/IMAGE/sahara-people.jpg",
    blend: "mix-blend-multiply opacity-60",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative flex min-h-[672px] items-end overflow-hidden px-5 pb-14 pt-36 sm:px-8 lg:px-12">
        <img src="/IMAGE/about-sahara.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-[#181818]/30" />
        <div className="relative z-10">
          <h1 className="anim-fade-up text-7xl font-light leading-none tracking-[-0.06em] text-white sm:text-8xl" style={{ animationDelay: "0.2s" }}>
            About Sahara
          </h1>
        </div>
      </section>

      {/* ── STAT BOXES ── */}
      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1416px]">
          <div className="flex flex-col gap-6 lg:flex-row">
            {/* Text */}
            <AnimateIn animation="slide-left" className="shrink-0 pt-2 lg:w-[340px]">
              <p className="text-[11px] font-semibold uppercase tracking-[.28em] text-[#CE3732]">Sahara at a Glance</p>
              <h2 className="mt-5 text-3xl font-light leading-snug text-black/50">
                Rooted in Africa. Built globally.
              </h2>
              <p className="mt-6 text-sm leading-7 text-black/25">
                One conviction: an African company can compete globally, build boldly, and lead responsibly.
              </p>
            </AnimateIn>
            {/* Boxes */}
            <StaggerIn className="flex flex-1 flex-col gap-4 sm:flex-row">
              {/* Gray — 30 years */}
              <div className="flex min-h-[380px] flex-1 flex-col justify-between rounded-[1.5rem] bg-[#EAEAEA] p-8">
                <p className="text-5xl font-light leading-[1] text-[#F04F26]">Beyond<br />Energy</p>
                <p className="text-sm leading-6 text-[#F04F26]">
                  Three decades of exploration, discovery, and responsible innovation across the energy value chain.
                </p>
              </div>
              {/* Yellow + gray stacked */}
              <div className="flex w-full flex-col gap-4 sm:w-[260px] sm:shrink-0">
                <div className="relative min-h-[210px] flex-1 overflow-hidden rounded-[1.5rem] bg-[#FDB615] p-7">
                  <p className="text-4xl font-light leading-[1] text-black/75">Global<br />Team</p>
                </div>
                <div className="flex items-center justify-between rounded-[1.5rem] bg-[#EAEAEA] p-6">
                  <p className="text-2xl font-light leading-tight text-[#68A53D]">African-owned<br />Multinational</p>
                </div>
              </div>
              {/* Black — gas */}
              <div className="relative flex min-h-[380px] flex-1 flex-col justify-end overflow-hidden rounded-[1.5rem] bg-[#181818] p-8">
                <img src={publicImages.power} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />
                <p className="relative z-10 text-4xl font-light leading-tight text-white">Integrated<br />portfolio</p>
              </div>
            </StaggerIn>
          </div>
        </div>
      </section>

      {/* ── CULTURE & THE SAHARA SPIRIT ── */}
      <section className="mx-5 overflow-hidden rounded-[3rem] sm:mx-8 lg:mx-12">
        <div
          className="relative flex min-h-[718px] flex-col md:flex-row"
          style={{ background: "#EE2F24" }}
        >
          {/* Text side */}
          <div className="relative z-10 flex max-w-[480px] flex-col justify-between p-10 lg:p-14">
            <div>
              <AnimateIn as="h2" animation="slide-left" immediate className="text-6xl font-light leading-none text-white">
                Culture &<br />The Sahara<br />Spirit
              </AnimateIn>
              <p className="mt-8 text-sm leading-7 text-white/75">
                What defines us isn't just our people — it's the commitment, resourcefulness, and disruptive creativity they bring to every goal.
              </p>
            </div>
            {/* Play button — opens YouTube modal */}
            <VideoButton videoId={YOUTUBE_ID} />
          </div>
          {/* YouTube thumbnail as right-side image */}
          <div className="relative min-h-[300px] flex-1">
            <img
              src={YOUTUBE_THUMB}
              alt="Sahara Group — Culture & The Sahara Spirit"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* subtle gradient blend on left edge */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#EE2F24] via-[#EE2F24]/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* ── CORE PRACTICES + SIDE CARDS ── */}
      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1416px] flex flex-col gap-6 lg:flex-row">
          {/* Core practices panel */}
          <div className="rounded-[1.5rem] bg-[#EAEAEA] p-8 lg:w-[583px] lg:shrink-0">
            <h2 className="text-3xl font-light text-black/50">Core Practices</h2>
            <div className="mt-6 grid grid-cols-5 gap-px bg-[#181818]/10">
              {corePractices.map((p) => (
                <div
                  key={p.label}
                  className="flex flex-col items-start gap-2 bg-[#EAEAEA] p-3 aspect-square justify-between"
                >
                  <StarIcon color={p.color} />
                  <p className="text-[9px] leading-tight text-black/50">{p.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Green + Orange cards */}
          <div className="flex flex-1 flex-col gap-4">
            <div className="relative min-h-[254px] flex-1 overflow-hidden rounded-[1.5rem] bg-[#68A53D] p-8 flex flex-col justify-between">
              <img
                src={publicImages.wind}
                alt=""
                className="absolute right-0 top-0 h-full w-3/5 object-cover"
                style={{ maskImage: "linear-gradient(to left, black 40%, transparent 90%)", WebkitMaskImage: "linear-gradient(to left, black 40%, transparent 90%)" }}
              />
              <h3 className="relative z-10 text-3xl font-light text-white">Cross-border exposure</h3>
              <div className="glass-edge relative z-10 flex h-14 w-14 items-center justify-center self-start rounded-full bg-[#181818]/20 text-white backdrop-blur-sm"><ArrowRightIcon className="h-5 w-5" /></div>
            </div>
            <div className="relative min-h-[254px] flex-1 overflow-hidden rounded-[1.5rem] bg-[#EC4D27] p-8 flex flex-col justify-between">
              <img
                src={publicImages.hero}
                alt=""
                className="absolute right-0 top-0 h-full w-2/3 object-cover opacity-40"
              />
              <h3 className="relative z-10 text-3xl font-light text-white">High-performance expectations</h3>
              <div className="glass-edge relative z-10 flex h-14 w-14 items-center justify-center self-start rounded-full bg-[#181818]/20 text-white backdrop-blur-sm"><ArrowRightIcon className="h-5 w-5" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VISION / MISSION ── */}
      <section className="px-5 py-0 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1416px]">
          <div className="relative border-y border-[#EE2F24]/20">
            <div className="grid md:grid-cols-2">
              <div className="flex flex-col items-center border-r border-[#EE2F24]/20 px-10 py-20">
                <p className="text-[11px] font-semibold uppercase tracking-[.28em] text-[#CE3732]">Vision</p>
                <p className="mt-10 max-w-sm text-center text-3xl font-light leading-tight text-black/50">
                  To be the responsible provider of choice wherever energy is consumed.
                </p>
              </div>
              <div className="flex flex-col items-center px-10 py-20">
                <p className="text-[11px] font-semibold uppercase tracking-[.28em] text-[#CE3732]">Mission</p>
                <p className="mt-10 max-w-xl text-center text-3xl font-light leading-tight text-black/50">
                  To transform through creativity, determination, and relationship building while continually seeking ways to generate value.
                </p>
              </div>
            </div>
            {/* Decorative bird */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
              <svg viewBox="0 0 340 200" width="340" height="200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="birdGrad" x1="0" y1="200" x2="340" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#EF3823" /><stop offset="1" stopColor="#F5821F" />
                  </linearGradient>
                </defs>
                <path d="M30 160 C70 160 100 130 120 100 C140 70 150 30 170 15 C190 0 230 25 270 90 C290 120 310 150 330 155 C310 130 285 85 270 55 C255 25 240 5 215 5 C190 5 170 35 150 30 C130 25 100 10 70 40 C50 60 35 110 30 160Z" fill="url(#birdGrad)" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── TIMELINE — horizontal scroll + flip on hover ── */}
      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1416px]">
          <p className="text-[11px] font-semibold uppercase tracking-[.28em] text-[#CE3732]">Our Journey</p>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-start">
            <AnimateIn as="h2" animation="slide-left" className="text-5xl font-light leading-none text-[#EE2F24]">
              Built on belief.<br />Sustained by action.
            </AnimateIn>
            <div className="flex items-center gap-4 rounded-2xl bg-[#F7F7F7] p-4 md:ml-auto md:max-w-[380px]">
              <p className="text-sm leading-6 text-[#F04F26]">
                Deliberate choices. Disciplined execution.
              </p>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#F04F26] text-[#F04F26]"><ArrowRightIcon className="h-5 w-5" /></div>
            </div>
          </div>

          {/* Horizontal scroll container */}
          <div className="mt-12 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex gap-4" style={{ width: "max-content" }}>
              {timeline.map((item, index) => (
                /* Flip card container */
                <div
                  key={item.year}
                  className="group w-[280px] shrink-0 sm:w-[320px]"
                  style={{ perspective: "1000px" }}
                >
                  {/* Inner — rotates on hover */}
                  <div
                    className="relative h-[509px] transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]"
                  >
                    {/* FRONT */}
                    <div
                      className={`absolute inset-0 flex flex-col overflow-hidden rounded-[3rem] p-6 [backface-visibility:hidden] ${index === 1 ? "bg-[#CE3732]" : ""}`}
                    >
                      {index === 1 && (
                        <img
                          src={publicImages.infrastructure}
                          alt=""
                          className="absolute inset-0 h-full w-full object-cover mix-blend-overlay opacity-60"
                        />
                      )}
                      <p className={`relative z-10 text-sm font-medium uppercase tracking-[.15em] ${index === 1 ? "text-white" : "text-[#CE3732]"}`}>
                        {item.year}
                      </p>
                      <div className={`relative z-10 ml-px mt-6 w-px flex-1 ${index === 1 ? "bg-white/40" : "bg-[#CE3732]"}`} style={{ alignSelf: "flex-start" }} />
                      <div className="relative z-10 mt-4">
                        <h3 className={`text-2xl font-light ${index === 1 ? "text-white" : "text-[#CE3732]"}`}>{item.title}</h3>
                        <p className={`mt-3 text-sm leading-6 ${index === 1 ? "text-white/70" : "text-[#989898]"}`}>{item.text}</p>
                      </div>
                    </div>

                    {/* BACK */}
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-[3rem] bg-[#CE3732] p-8 [backface-visibility:hidden] [transform:rotateY(180deg)]"
                    >
                      <p className="text-8xl font-black italic leading-none tracking-tighter text-white/20">{item.year}</p>
                      <p className="mt-6 text-center text-3xl font-light leading-tight text-white">{item.title}</p>
                      <div className="mt-6 h-px w-16 bg-white/40" />
                      <p className="mt-6 text-center text-sm leading-6 text-white/70">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── GLOBAL RELEVANCE ── */}
      <section className="bg-[#EAEAEA] px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1416px]">
          <AnimateIn as="h2" className="text-center text-7xl font-extralight leading-none tracking-[-0.06em] text-black/75">
            Global Relevance
          </AnimateIn>
          <p className="mt-4 text-center text-sm text-black/25">Local relevance + global standards</p>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {["Côte d'Ivoire","Cameroon","Ghana","Guinea","Kenya","Malawi","Nigeria","Rwanda","Senegal","Singapore","South Sudan","Switzerland","Tanzania","Uganda","UAE","Zambia"].map(c => (
              <span key={c} className="rounded-full border border-[#EE2F24]/30 px-3 py-1 text-[10px] uppercase tracking-[.15em] text-[#EE2F24]/70">{c}</span>
            ))}
          </div>
          <div className="mt-8">
            <GlobeSection />
          </div>
        </div>
      </section>

      {/* ── MORE ABOUT US ── */}
      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1416px]">
          <AnimateIn as="h2" className="text-5xl font-light text-[#EE2F24]">More About Us</AnimateIn>
          <StaggerIn className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {moreAboutCards.map((card) => (
              <article key={card.title} className="flex flex-col">
                <div className="card-hover relative h-[448px] overflow-hidden rounded-[3rem]" style={{ background: card.bg }}>
                  <img src={card.image} alt="" className={`absolute inset-0 h-full w-full object-cover ${card.blend}`} />
                </div>
                <div className="px-2 pt-6">
                  <h3 className="text-2xl font-light leading-snug text-black/75">{card.title}</h3>
                  {card.subtitle && <p className="mt-2 text-sm leading-6 text-black/25">{card.subtitle}</p>}
                </div>
              </article>
            ))}
          </StaggerIn>
        </div>
      </section>
    </>
  );
}
