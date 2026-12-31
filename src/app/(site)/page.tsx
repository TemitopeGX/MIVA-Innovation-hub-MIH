import Link from "next/link";
import EventRow from "@/components/event-row";
import HeroCarousel from "@/components/hero-carousel";
import ProjectCard from "@/components/project-card";
import { btn, container, Eyebrow, h2, SectionHead } from "@/components/ui";
import { events, projects } from "@/lib/data";
import { images } from "@/lib/images";

// Demo content: replace the figures and listings below with real ones.
const stats = [["120+", "Student members"], ["8", "Active projects"], ["24", "Sessions run"], ["5", "Build tracks"]];

const tracks = [
  ["Web engineering", "Sites and platforms students actually use.", "Next.js, Tailwind, APIs"],
  ["Mobile apps", "Products built for the phones in our pockets.", "Flutter, React Native"],
  ["AI and data", "Models, dashboards and useful automation.", "Python, SQL, LLMs"],
  ["Product design", "Research, flows and interfaces before code.", "Figma, user testing"],
  ["Cloud and security", "Ship it, keep it running and keep it safe.", "Linux, CI/CD, cloud"],
];

const steps = [
  ["Join", "Sign up with your student email and pick a track. No experience needed."],
  ["Learn", "Attend workshops, or watch the recordings when your schedule allows."],
  ["Build", "Join a project team, take on a task and get your work reviewed."],
  ["Ship", "Release it, present it on demo day and add it to your portfolio."],
];

const rhythm = [
  ["Monday", "Team stand-up", "Projects share progress and blockers."],
  ["Wednesday", "Skill workshop", "Hands-on, led by a member or guest."],
  ["Friday", "Open build hour", "Drop in, pair up and get unstuck."],
  ["Month end", "Demo day", "Teams show what they shipped."],
];

const faqs = [
  ["Who can join?", "Any Miva Open University student, from any programme or level."],
  ["Do I need to know how to code?", "No. Design, writing, research and project coordination are all part of building."],
  ["How much time does it take?", "Plan for about three hours a week. Sessions are recorded for those who miss them."],
  ["Can I bring my own idea?", "Yes. Pitch it at a kickoff or demo day and gather a team around it."],
];

function Photo({ src, alt, className }: { src: string; alt: string; className: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={`w-full rounded-3xl object-cover ${className}`} />;
}

export default function Home() {
  return (
    <>
      <section className={`${container} pt-12 md:pt-16`}>
        <div className="mb-10 grid items-end gap-8 lg:grid-cols-12">
          <h1 className="text-5xl leading-[1.02] font-bold tracking-[-0.045em] sm:text-6xl lg:col-span-8 lg:text-[88px]">
            Where Miva students build <span className="text-red">real things.</span>
          </h1>
          <div className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-slate">The Innovation Hub is the university&apos;s technical build team. Learn a skill, join a project and ship it together.</p>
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
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse gap-1">
              <dt className="text-slate">{label}</dt>
              <dd className="text-5xl font-bold tracking-tight md:text-6xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${container} grid items-center gap-12 py-24 lg:grid-cols-2 lg:gap-24 lg:py-32`}>
        <Photo src={images.group(1100)} alt="Students sitting together with laptops" className="aspect-[5/4]" />
        <div>
          <Eyebrow>About the Hub</Eyebrow>
          <h2 className={`${h2} mt-5`}>Online study doesn&apos;t have to be solo.</h2>
          <p className="mt-6 text-lg leading-relaxed text-slate">The Hub gives you people to build with: a team, a mentor and a project with a real deadline. Members work the way product teams do.</p>
          <ul className="mt-8 divide-y divide-line border-y border-line font-semibold">
            {["Short sprints with clear tasks", "Code and design reviews from peers", "A demo at the end of every cycle"].map((item) => (
              <li key={item} className="flex items-center gap-4 py-4"><span aria-hidden className="text-red">✓</span>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="tracks" className="scroll-mt-24 bg-mist py-24 lg:py-32">
        <div className={container}>
          <SectionHead eyebrow="Tracks" title="Pick the craft you want to get good at.">Every member starts in one track, and project teams mix them.</SectionHead>
          <ul className="border-t border-navy/15">
            {tracks.map(([title, text, tools]) => (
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
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
          {projects.map((p) => <ProjectCard key={p.name} name={p.name} />)}
        </div>
      </section>

      <section className="bg-navy py-24 text-white lg:py-32">
        <div className={container}>
          <h2 className={`${h2} max-w-2xl`}>From your first session to shipped work.</h2>
          <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], i) => (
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
        <ul className="border-t border-line">
          {events.slice(0, 3).map((e) => <EventRow key={e.id} event={e} />)}
        </ul>
      </section>

      <section className={`${container} grid gap-12 pb-24 lg:grid-cols-2 lg:gap-24 lg:pb-32`}>
        <Photo src={images.classroom(1100)} alt="A student with a laptop in a lecture room" className="h-80 lg:h-full" />
        <div>
          <Eyebrow>Weekly rhythm</Eyebrow>
          <h2 className={`${h2} mt-5`}>A steady pace you can keep.</h2>
          <dl className="mt-10 border-t border-line">
            {rhythm.map(([when, title, text]) => (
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
            <h2 className={`${h2} mt-5`}>Before you join.</h2>
          </div>
          <div className="space-y-3 lg:col-span-7 lg:col-start-6">
            {faqs.map(([q, a]) => (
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
          <img src={images.focus(1400)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-30" />
          <div className="relative max-w-2xl">
            <h2 className="text-4xl leading-[1.05] font-bold tracking-[-0.035em] md:text-6xl">Got an idea? Bring it.</h2>
            <p className="mt-5 text-lg text-white/80">Find your team at the next kickoff.</p>
            <Link href="/register" className={`${btn.red} mt-9`}>Join the Hub</Link>
          </div>
        </div>
      </section>
    </>
  );
}
