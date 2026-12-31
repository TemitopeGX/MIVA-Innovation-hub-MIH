"use client";

import Link from "next/link";
import { useLive } from "@/lib/content";
import { useMyTeam } from "@/lib/teams";
import { useSaved } from "@/lib/use-saved";
import { panel } from "./dashboard-ui";
import EventRow from "./event-row";

export default function Overview() {
  const [rsvps] = useSaved<number[]>("rsvps", []);
  const [joined] = useSaved<number[]>("joined", []);
  const { events, projects, sessions } = useLive();
  const { team, request } = useMyTeam();
  const stats = [
    ["Events you're attending", events.filter((e) => rsvps.includes(e.id)).length, "/dashboard/events"],
    ["Projects you've joined", projects.filter((p) => joined.includes(p.id)).length, "/dashboard/projects"],
    ["Sessions in the library", sessions.length, "/dashboard/sessions"],
  ] as const;

  return (
    <div className="space-y-6">
      <Link href="/dashboard/team" className={`${panel} flex flex-wrap items-center justify-between gap-3 hover:ring-1 hover:ring-navy/30`}>
        <span>
          <span className="block text-sm font-semibold text-slate">Your team</span>
          <span className="block text-xl font-bold">{team ? team.name : request?.status === "Pending" ? "Request waiting for review" : "You haven't joined a team yet"}</span>
        </span>
        <span className="text-sm font-semibold text-red-dark">{team || request?.status === "Pending" ? "View" : "Choose a team"} →</span>
      </Link>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(([label, value, href]) => (
          <Link key={label} href={href} className={`${panel} hover:ring-1 hover:ring-navy/30`}>
            <p className="text-sm font-semibold text-slate">{label}</p>
            <p className="mt-3 text-5xl font-bold tracking-tight">{value}</p>
          </Link>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-3">
        <section className={`${panel} xl:col-span-2`}>
          <h2 className="text-xl font-bold">Upcoming events</h2>
          <ul className="[&>li:last-child]:border-0">
            {events.slice(0, 3).map((e) => <EventRow key={e.id} event={e} />)}
          </ul>
        </section>
        <section className={`${panel} h-fit`}>
          <h2 className="text-xl font-bold">Projects</h2>
          <ul className="mt-2 divide-y divide-line">
            {projects.map((p) => (
              <li key={p.id} className="py-4">
                <p className="font-semibold">{p.name}</p>
                <p className="text-sm text-slate">{p.status} · {p.team}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
