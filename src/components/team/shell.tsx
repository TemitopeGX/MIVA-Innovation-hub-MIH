"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useContent } from "@/lib/content";
import { useLeadTeam, useTeams } from "@/lib/teams";
import { Icon, type IconName } from "../admin/ui";
import Avatar from "../avatar";
import Logo from "../logo";
import NoticeBell from "../notice-bell";

type NavLink = { label: string; href: string; icon: IconName; count?: "requests" | "members" | "tasks" | "meetings" | "resources" | "announcements" };

const groups: { title: string; links: NavLink[] }[] = [
  { title: "Dashboard", links: [{ label: "Overview", href: "/team", icon: "overview" }] },
  {
    title: "People",
    links: [
      { label: "Join requests", href: "/team/requests", icon: "inbox", count: "requests" },
      { label: "Members", href: "/team/members", icon: "members", count: "members" },
    ],
  },
  {
    title: "Team work",
    links: [
      { label: "Tasks", href: "/team/tasks", icon: "check", count: "tasks" },
      { label: "Meetings", href: "/team/meetings", icon: "events", count: "meetings" },
      { label: "Resources", href: "/team/resources", icon: "projects", count: "resources" },
      { label: "Announcements", href: "/team/announcements", icon: "announce", count: "announcements" },
    ],
  },
  { title: "Settings", links: [{ label: "Team details", href: "/team/details", icon: "settings" }] },
];

// Laid out like the admin panel (admin/shell.tsx), limited to one team.
export default function TeamShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { teams, teamRequests, members } = useTeams();
  const { announcements, tasks, meetings, resources } = useContent().content;
  const [team, setTeam] = useLeadTeam();
  const [open, setOpen] = useState(false);
  const counts = {
    requests: teamRequests.filter((r) => r.teamId === team?.id && r.status === "Pending").length,
    members: members.filter((m) => m.teamId === team?.id).length,
    announcements: announcements.filter((a) => a.teamId === team?.id).length,
    tasks: tasks.filter((t) => t.teamId === team?.id && t.status !== "Done").length,
    meetings: meetings.filter((m) => m.teamId === team?.id).length,
    resources: resources.filter((r) => r.teamId === team?.id).length,
  };

  return (
    <div className="min-h-screen bg-mist lg:flex">
      {open && <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-navy-deep/60 lg:hidden" />}
      <aside className={`${open ? "flex" : "hidden"} fixed inset-y-0 left-0 z-50 w-72 flex-col overflow-y-auto bg-navy-deep text-white lg:sticky lg:top-0 lg:flex lg:h-screen`}>
        <Link href="/team" className="flex flex-col items-start gap-3 px-6 py-6">
          <Logo hubOnly light />
          <span className="rounded-full bg-red px-2.5 py-1 text-xs font-bold whitespace-nowrap">Team Lead</span>
        </Link>
        {team && (
          <label className="px-6 pb-2 text-xs font-semibold text-white/40">
            Demo: preview another team
            <select value={team.id} onChange={(e) => setTeam(Number(e.target.value))} className="mt-1.5 block h-10 w-full rounded-lg border border-white/15 bg-navy px-3 text-sm text-white">
              {teams.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </label>
        )}
        <nav className="flex-1 space-y-5 px-3 py-3">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="px-3 pb-2 text-xs font-semibold text-white/40">{group.title}</p>
              {group.links.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={path === link.href ? "page" : undefined} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white aria-[current=page]:bg-red aria-[current=page]:text-white">
                  <Icon name={link.icon} />
                  {link.label}
                  {link.count && <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-xs">{counts[link.count]}</span>}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="m-3 rounded-2xl bg-white/5 p-4">
          <div className="flex items-center gap-3">
            <Avatar name={team?.leadName || "Team Lead"} photo="" className="size-10 text-xs" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{team?.leadName || "No lead yet"}</p>
              <p className="text-xs text-white/50">Team Lead (demo)</p>
            </div>
          </div>
          <Link href="/" className="mt-3 block rounded-lg border border-white/15 py-2 text-center text-xs font-semibold hover:bg-white/10">Exit dashboard</Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[72px] items-center gap-3 border-b border-line bg-white px-4 md:px-8">
          <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-xl border border-line lg:hidden"><Icon name="menu" /></button>
          <p className="truncate font-bold">{team?.name ?? "Team"}</p>
          <div className="ml-auto flex items-center gap-2">
            {team && <NoticeBell to={`team:${team.id}`} href="/team/requests" />}
            <Link href="/" className="flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white hover:bg-steel">View site <Icon name="external" className="size-4" /></Link>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-8">
          {team ? (
            // Remounts on switching team so half-typed forms do not carry over.
            <div key={team.id}>{children}</div>
          ) : (
            <p className="py-16 text-center text-slate">There are no teams yet.</p>
          )}
        </main>
      </div>
    </div>
  );
}
