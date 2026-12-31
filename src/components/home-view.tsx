import Link from "next/link";
import { home } from "@/lib/data";
import { EventList, ProjectGrid } from "./content-lists";
import HeroCarousel from "./hero-carousel";
import { btn, container, Eyebrow, h2, SectionHead } from "./ui";

function Photo({ src, alt, className }: { src: string; alt: string; className: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={`w-full rounded-3xl object-cover ${className}`} />;
}

export default function HomeView() {
  const { hero, stats, about, tracksHead, tracks, stepsTitle, steps, weekly, faqTitle, faqs, cta } = home;
  return (
    <>
      <section className={`${container} pt-12 md:pt-16`}>
        <div className="mb-10 grid items-end gap-8 lg:grid-cols-12">
          <h1 className="text-5xl leading-[1.02] font-bold tracking-[-0.045em] sm:text-6xl lg:col-span-8 lg:text-[88px]">
            {hero.title} <span className="text-red">{hero.highlight}</span>
          </h1>
          <div className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-slate">{hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className={btn.red}>Join the Hub</Link>
              <Link href="/projects" className={btn.outline}>See our work</Link>
            </div>
          </div>
        </div>
        <HeroCarousel />
      </section>

      <section className={container}>
        <dl className="grid grid-cols-2 gap-y-10 border-b border-line py-16 lg:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse gap-1">
              <dt className="text-slate">{label}</dt>
              <dd className="text-5xl font-bold tracking-tight md:text-6xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${container} grid items-center gap-12 py-24 lg:grid-cols-2 lg:gap-24 lg:py-32`}>
        <Photo src={about.image} alt="" className="aspect-[5/4]" />
        <div>
          <Eyebrow>About the Hub</Eyebrow>
          <h2 className={`${h2} mt-5`}>{about.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-slate">{about.text}</p>
          <ul className="mt-8 divide-y divide-line border-y border-line font-semibold">
            {about.points.map((item) => (
              <li key={item} className="flex items-center gap-4 py-4"><span aria-hidden className="text-red">✓</span>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="tracks" className="scroll-mt-24 bg-mist py-24 lg:py-32">
        <div className={container}>
          <SectionHead eyebrow="Tracks" title={tracksHead.title}>{tracksHead.text}</SectionHead>
          <ul className="border-t border-navy/15">
            {tracks.map(({ title, text, tools }) => (
              <li key={title} className="border-b border-navy/15">
                <Link href="/register" className="group grid items-center gap-3 py-8 lg:grid-cols-12">
                  <h3 className="text-2xl font-bold tracking-tight group-hover:text-red md:text-3xl lg:col-span-4">{title}</h3>
                  <p className="text-slate lg:col-span-4">{text}</p>
                  <p className="text-sm font-semibold lg:col-span-3">{tools}</p>
                  <span aria-hidden className="hidden size-12 place-items-center justify-self-end rounded-full border border-navy/20 transition group-hover:border-red group-hover:bg-red group-hover:text-white lg:grid">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${container} py-24 lg:py-32`}>
        <SectionHead eyebrow="Projects" title="Work you can point to.">
          <Link href="/projects" className={btn.outline}>All projects</Link>
        </SectionHead>
        <ProjectGrid className="grid gap-x-6 gap-y-12 md:grid-cols-3" />
      </section>

      <section className="bg-navy py-24 text-white lg:py-32">
        <div className={container}>
          <h2 className={`${h2} max-w-2xl`}>{stepsTitle}</h2>
          <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ title, text }, i) => (
              <li key={title} className="border-t border-white/20 pt-6">
                <span className="text-sm font-semibold text-tan">Step {i + 1}</span>
                <h3 className="mt-10 text-3xl font-bold tracking-tight">{title}</h3>
                <p className="mt-3 leading-relaxed text-white/65">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${container} py-24 lg:py-32`}>
        <SectionHead eyebrow="Coming up" title="Next on the calendar.">
          <Link href="/events" className={btn.outline}>All events</Link>
        </SectionHead>
        <EventList limit={3} className="border-t border-line" />
      </section>

      <section className={`${container} grid gap-12 pb-24 lg:grid-cols-2 lg:gap-24 lg:pb-32`}>
        <Photo src={weekly.image} alt="" className="h-80 lg:h-full" />
        <div>
          <Eyebrow>Weekly rhythm</Eyebrow>
          <h2 className={`${h2} mt-5`}>{weekly.title}</h2>
          <dl className="mt-10 border-t border-line">
            {weekly.items.map(({ when, title, text }) => (
              <div key={title} className="grid gap-1 border-b border-line py-6 sm:grid-cols-[140px_1fr]">
                <dt className="text-sm font-semibold text-red-dark">{when}</dt>
                <dd>
                  <p className="text-lg font-bold">{title}</p>
                  <p className="text-slate">{text}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-mist py-24 lg:py-32">
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Eyebrow>Questions</Eyebrow>
            <h2 className={`${h2} mt-5`}>{faqTitle}</h2>
          </div>
          <div className="space-y-3 lg:col-span-7 lg:col-start-6">
            {faqs.map(({ question: q, answer: a }) => (
              <details key={q} className="group rounded-2xl bg-white px-7 py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {q}
                  <span aria-hidden className="text-2xl font-normal text-red transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-slate">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${container} py-24`}>
        <div className="relative overflow-hidden rounded-[32px] bg-navy px-8 py-20 text-white md:px-16 md:py-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cta.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-30" />
          <div className="relative max-w-2xl">
            <h2 className="text-4xl leading-[1.05] font-bold tracking-[-0.035em] md:text-6xl">{cta.title}</h2>
            <p className="mt-5 text-lg text-white/80">{cta.text}</p>
            <Link href="/register" className={`${btn.red} mt-9`}>Join the Hub</Link>
          </div>
        </div>
      </section>
    </>
  );
}
