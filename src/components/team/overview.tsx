"use client";

import Link from "next/link";
import { useContent } from "@/lib/content";
import { formatDate } from "@/lib/data";
import { useLeadTeam } from "@/lib/teams";
import { Bar, card, CardHead, Icon, type IconName, Pill } from "../admin/ui";
import { btn } from "../ui";

const more = (href: string) => <Link href={href} className="text-sm font-semibold whitespace-nowrap text-red-dark hover:underline">View all →</Link>;

// Mirrors the admin overview (admin/overview.tsx) for one team.
export default function TeamOverview() {
  const [team] = useLeadTeam();
  const { members, teamRequests, tasks, meetings, notices } = useContent().content;
  if (!team) return null;

  const mine = <T extends { teamId?: number }>(list: T[]) => list.filter((i) => i.teamId === team.id);
  const people = mine(members);
  const work = mine(tasks);
  const done = work.filter((t) => t.status === "Done").length;
  const waiting = mine(teamRequests).filter((r) => r.status === "Pending").length;
  const planned = mine(meetings).sort((a, b) => a.date.localeCompare(b.date));
  const activity = notices.filter((n) => n.to === `team:${team.id}`).slice(0, 5);

  const stats: { label: string; value: number; note: string; href: string; icon: IconName; tone: string }[] = [
    { label: "Join requests", value: waiting, note: "waiting for review", href: "/team/requests", icon: "inbox", tone: "bg-red/10 text-red" },
    { label: "Members", value: people.length, note: `across ${team.areas.length} areas`, href: "/team/members", icon: "members", tone: "bg-emerald-100 text-emerald-700" },
    { label: "Open tasks", value: work.length - done, note: `${done} done`, href: "/team/tasks", icon: "check", tone: "bg-navy/10 text-navy" },
    { label: "Meetings", value: planned.length, note: "scheduled", href: "/team/meetings", icon: "events", tone: "bg-tan/25 text-[#6f5338]" },
  ];

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-navy p-6 text-white md:p-10">
        <div aria-hidden className="absolute -top-24 -right-16 size-72 rounded-full bg-red/60" />
        <div aria-hidden className="absolute -bottom-32 right-40 size-64 rounded-full border-[36px] border-white/10" />
        <div className="relative max-w-xl">
          <h1 className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">{team.name}</h1>
          <p className="mt-2 text-white/80">{team.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/team/tasks" className={btn.red}>Hand out tasks</Link>
            <Link href="/team/meetings" className={btn.white}>Schedule a meeting</Link>
          </div>
        </div>
      </section>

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

      <div className="grid items-start gap-6 xl:grid-cols-3">
        <section className={`${card} xl:col-span-2`}>
          <CardHead title="Task progress" text="Finished tasks for each member" action={more("/team/tasks")} />
          <ul className="space-y-4 p-5">
            {people.map((m) => {
              const theirs = work.filter((t) => t.assignee === m.email);
              const finished = theirs.filter((t) => t.status === "Done").length;
              return (
                <li key={m.id}>
                  <div className="mb-1.5 flex justify-between gap-3 text-sm">
                    <span className="truncate font-semibold">{m.name}</span>
                    <span className="text-slate">{finished} of {theirs.length}</span>
                  </div>
                  <Bar value={Math.round((finished / (theirs.length || 1)) * 100)} label={`${m.name} task progress`} />
                </li>
              );
            })}
            {!people.length && <li className="text-slate">No members yet.</li>}
          </ul>
        </section>
        <div className="space-y-6">
          <section className={card}>
            <CardHead title="Meetings" action={more("/team/meetings")} />
            <ul className="divide-y divide-line">
              {planned.slice(0, 3).map((m) => (
                <li key={m.id} className="flex items-center gap-3 px-5 py-3">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{m.title}</span>
                    <span className="block text-xs text-slate">{formatDate(m.date)} · {m.time}</span>
                  </span>
                  <Pill>{m.mode}</Pill>
                </li>
              ))}
              {!planned.length && <li className="px-5 py-6 text-sm text-slate">Nothing scheduled.</li>}
            </ul>
          </section>
          <section className={card}>
            <CardHead title="Recent activity" />
            <ul className="divide-y divide-line">
              {activity.map((n) => (
                <li key={n.id} className="px-5 py-3 text-sm">
                  {n.text}
                  <span className="block text-xs text-slate">{formatDate(n.date)}</span>
                </li>
              ))}
              {!activity.length && <li className="px-5 py-6 text-sm text-slate">Nothing yet.</li>}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
