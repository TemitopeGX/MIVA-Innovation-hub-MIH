"use client";

import Link from "next/link";
import { useContent } from "@/lib/content";
import { btn } from "../ui";
import { Bar, card, CardHead, Icon, type IconName, Pill, progressOf } from "./ui";

const month = (iso: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
const more = (href: string) => <Link href={href} className="text-sm font-semibold whitespace-nowrap text-red-dark hover:underline">View all →</Link>;

export default function AdminOverview() {
  const { events, projects, sessions, members, requests } = useContent().content;
  const waiting = requests.filter((r) => r.status === "Pending").length;

  const stats: { label: string; value: number; note: string; href: string; icon: IconName; tone: string }[] = [
    { label: "Events", value: events.length, note: `${events.filter((e) => e.type === "Workshop").length} workshops`, href: "/admin/events", icon: "events", tone: "bg-red/10 text-red" },
    { label: "Projects", value: projects.length, note: `${projects.filter((p) => p.status === "In Progress").length} in progress`, href: "/admin/projects", icon: "projects", tone: "bg-navy/10 text-navy" },
    { label: "Sessions", value: sessions.length, note: `${sessions.filter((s) => s.videoUrl).length} with a recording`, href: "/admin/sessions", icon: "sessions", tone: "bg-tan/25 text-[#6f5338]" },
    { label: "Members", value: members.length, note: `${members.filter((m) => m.status === "Active").length} active`, href: "/admin/members", icon: "members", tone: "bg-emerald-100 text-emerald-700" },
  ];

  // Events per month, for the chart.
  const byMonth = Object.entries(events.reduce<Record<string, number>>((all, e) => (e.date ? { ...all, [e.date.slice(0, 7)]: (all[e.date.slice(0, 7)] ?? 0) + 1 } : all), {})).sort().slice(-6);
  const peak = Math.max(1, ...byMonth.map(([, n]) => n));

  const samples = [...events.map((e) => e.title), ...projects.map((p) => p.name), ...sessions.map((s) => s.title), ...members.map((m) => m.name)].filter((t) => t.startsWith("Sample")).length;
  const checks = [
    { ok: !waiting, text: waiting ? `${waiting} join requests are waiting` : "No join requests waiting", href: "/admin/requests" },
    { ok: !samples, text: samples ? `${samples} entries are still sample content` : "No sample entries left", href: "/admin/events" },
    { ok: sessions.every((s) => s.videoUrl), text: sessions.every((s) => s.videoUrl) ? "Every session has a recording" : `${sessions.filter((s) => !s.videoUrl).length} sessions have no recording link`, href: "/admin/sessions" },
    { ok: sessions.every((s) => s.date), text: sessions.every((s) => s.date) ? "Every session has a date" : `${sessions.filter((s) => !s.date).length} sessions have no date`, href: "/admin/sessions" },
    { ok: [...events, ...projects].every((x) => x.image), text: [...events, ...projects].every((x) => x.image) ? "All events and projects have images" : `${[...events, ...projects].filter((x) => !x.image).length} events or projects have no image`, href: "/admin/projects" },
  ];

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-navy p-6 text-white md:p-10">
        <div aria-hidden className="absolute -top-24 -right-16 size-72 rounded-full bg-red/60" />
        <div aria-hidden className="absolute -bottom-32 right-40 size-64 rounded-full border-[36px] border-white/10" />
        <div className="relative max-w-xl">
          <h1 className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">Content manager</h1>
          <p className="mt-2 text-white/80">Everything visitors and members see, managed from one place.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/admin/events" className={btn.red}>Manage events</Link>
            <Link href="/admin/announcements" className={btn.white}>Post an announcement</Link>
          </div>
        </div>
      </section>

      <p className="rounded-2xl border border-tan/50 bg-white px-5 py-3 text-sm"><strong>Demo mode:</strong> edits are saved in this browser only, so other people don&apos;t see them. This admin area has no sign-in yet.</p>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className={`${card} p-5 transition hover:-translate-y-0.5 hover:shadow-lg`}>
            <div className="flex items-start justify-between">
              <p className="text-sm font-semibold text-slate">{s.label}</p>
              <span className={`grid size-11 place-items-center rounded-xl ${s.tone}`}><Icon name={s.icon} /></span>
            </div>
            <p className="text-4xl font-bold tracking-tight">{s.value}</p>
            <p className="mt-2 text-sm text-slate">{s.note}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className={`${card} xl:col-span-2`}>
          <CardHead title="Events by month" text="How full the calendar is" />
          <div className="flex h-64 items-end gap-4 px-5 pt-6 pb-4">
            {byMonth.map(([key, n]) => (
              <div key={key} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-sm font-bold">{n}</span>
                <div className="w-full max-w-20 rounded-t-lg bg-gradient-to-t from-navy to-steel" style={{ height: `${(n / peak) * 80}%` }} />
                <span className="text-xs font-semibold text-slate">{month(`${key}-01`, { month: "short", year: "2-digit" })}</span>
              </div>
            ))}
            {!byMonth.length && <p className="m-auto text-slate">No dated events yet.</p>}
          </div>
        </section>
        <section className={card}>
          <CardHead title="Content checklist" text="Before you share the site" />
          <ul className="divide-y divide-line">
            {checks.map((c, i) => (
              <li key={i}>
                <Link href={c.href} className="flex items-center gap-3 px-5 py-4 text-sm hover:bg-mist">
                  <span className={`grid size-8 place-items-center rounded-full ${c.ok ? "bg-emerald-100 text-emerald-700" : "bg-red/10 text-red"}`}><Icon name={c.ok ? "check" : "alert"} className="size-4" /></span>
                  <span className={c.ok ? "text-slate" : "font-semibold"}>{c.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${card} xl:col-span-2`}>
          <CardHead title="Next events" action={more("/admin/events")} />
          <ul className="divide-y divide-line">
            {events.slice(0, 5).map((e) => (
              <li key={e.id} className="flex items-center gap-4 px-5 py-3">
                <span className="grid size-14 shrink-0 place-content-center rounded-xl bg-mist text-center">
                  <span className="text-lg leading-none font-bold">{e.date ? month(e.date, { day: "2-digit" }) : "–"}</span>
                  <span className="text-xs font-semibold text-red-dark">{e.date ? month(e.date, { month: "short" }) : ""}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{e.title}</span>
                  <span className="block truncate text-sm text-slate">{e.time} · {e.venue}</span>
                </span>
                <span className="hidden sm:block"><Pill>{e.type}</Pill></span>
              </li>
            ))}
          </ul>
        </section>
        <div className="space-y-6">
          <section className={card}>
            <CardHead title="Project progress" action={more("/admin/projects")} />
            <ul className="space-y-4 p-5">
              {projects.map((p) => (
                <li key={p.id}>
                  <div className="mb-1.5 flex justify-between gap-3 text-sm">
                    <span className="truncate font-semibold">{p.name}</span>
                    <span className="text-slate">{progressOf(p.milestones)}%</span>
                  </div>
                  <Bar value={progressOf(p.milestones)} label={`${p.name} progress`} />
                </li>
              ))}
            </ul>
          </section>
          <section className={card}>
            <CardHead title="Members" action={more("/admin/members")} />
            <ul className="divide-y divide-line">
              {members.slice(0, 4).map((m) => (
                <li key={m.id} className="flex items-center gap-3 px-5 py-3">
                  <span className="grid size-9 place-items-center rounded-full bg-navy text-xs font-bold text-white">{m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{m.name}</span>
                    <span className="block truncate text-xs text-slate">{m.email}</span>
                  </span>
                  <Pill>{m.role}</Pill>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
