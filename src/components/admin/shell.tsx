"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useContent } from "@/lib/content";
import { useProfile } from "@/lib/profile";
import Avatar from "../avatar";
import Logo from "../logo";
import NoticeBell from "../notice-bell";
import { Icon, type IconName } from "./ui";

type Link_ = { label: string; href: string; icon: IconName; count?: "events" | "projects" | "sessions" | "members" | "announcements" };

const groups: { title: string; links: Link_[] }[] = [
  { title: "Dashboard", links: [{ label: "Overview", href: "/admin", icon: "overview" }] },
  {
    title: "Content",
    links: [
      { label: "Events", href: "/admin/events", icon: "events", count: "events" },
      { label: "Projects", href: "/admin/projects", icon: "projects", count: "projects" },
      { label: "Sessions", href: "/admin/sessions", icon: "sessions", count: "sessions" },
    ],
  },
  {
    title: "Engagement",
    links: [
      { label: "Announcements", href: "/admin/announcements", icon: "announce", count: "announcements" },
      { label: "RSVPs", href: "/admin/rsvps", icon: "ticket" },
      { label: "Project requests", href: "/admin/requests", icon: "inbox" },
    ],
  },
  {
    title: "Teams",
    links: [
      { label: "Teams and leads", href: "/admin/teams", icon: "members" },
      { label: "Team requests", href: "/admin/team-requests", icon: "inbox" },
    ],
  },
  { title: "People", links: [{ label: "Members", href: "/admin/members", icon: "members", count: "members" }] },
  { title: "System", links: [{ label: "Settings", href: "/admin/settings", icon: "settings" }] },
];

function Search() {
  const { content } = useContent();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const results = q
    ? [
        ...content.events.map((e) => ({ name: e.title, kind: "Event", href: "/admin/events" })),
        ...content.projects.map((p) => ({ name: p.name, kind: "Project", href: "/admin/projects" })),
        ...content.sessions.map((s) => ({ name: s.title, kind: "Session", href: "/admin/sessions" })),
        ...content.members.map((m) => ({ name: m.name, kind: "Member", href: "/admin/members" })),
      ].filter((r) => r.name.toLowerCase().includes(q)).slice(0, 7)
    : [];

  return (
    <div className="relative hidden w-full max-w-md md:block">
      <Icon name="search" className="pointer-events-none absolute top-3 left-3.5 size-5 text-slate" />
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Escape" && setQuery("")} placeholder="Search all content" aria-label="Search all content" className="h-11 w-full rounded-xl border border-line bg-mist pr-3 pl-11 text-sm focus:border-navy focus:bg-white" />
      {q && (
        <ul className="absolute top-13 right-0 left-0 z-40 rounded-xl border border-line bg-white p-1.5 shadow-xl">
          {results.map((r, i) => (
            <li key={i}>
              <Link href={r.href} onClick={() => setQuery("")} className="flex justify-between gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-mist">
                <span className="font-semibold">{r.name}</span>
                <span className="text-slate">{r.kind}</span>
              </Link>
            </li>
          ))}
          {!results.length && <li className="px-3 py-2.5 text-sm text-slate">No matches</li>}
        </ul>
      )}
    </div>
  );
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { content, changes } = useContent();
  const [profile] = useProfile();
  const [open, setOpen] = useState(false);
  const edited = Object.keys(changes).length;

  return (
    <div className="min-h-screen bg-mist lg:flex">
      {open && <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-navy-deep/60 lg:hidden" />}
      <aside className={`${open ? "flex" : "hidden"} fixed inset-y-0 left-0 z-50 w-72 flex-col overflow-y-auto bg-navy-deep text-white lg:sticky lg:top-0 lg:flex lg:h-screen`}>
        <Link href="/admin" className="flex flex-col items-start gap-3 px-6 py-6">
          <Logo hubOnly light />
          <span className="rounded-full bg-red px-2.5 py-1 text-xs font-bold">Admin</span>
        </Link>
        <nav className="flex-1 space-y-5 px-3 py-3">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="px-3 pb-2 text-xs font-semibold text-white/40">{group.title}</p>
              {group.links.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={path === link.href ? "page" : undefined} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white aria-[current=page]:bg-red aria-[current=page]:text-white">
                  <Icon name={link.icon} />
                  {link.label}
                  {link.count && <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-xs">{content[link.count].length}</span>}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="m-3 rounded-2xl bg-white/5 p-4">
          <div className="flex items-center gap-3">
            <Avatar name={profile.name} photo={profile.photo} className="size-10 text-xs" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{profile.name}</p>
              <p className="text-xs text-white/50">Administrator (demo)</p>
            </div>
          </div>
          <Link href="/" className="mt-3 block rounded-lg border border-white/15 py-2 text-center text-xs font-semibold hover:bg-white/10">Exit admin</Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[72px] items-center gap-3 border-b border-line bg-white px-4 md:px-8">
          <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-xl border border-line lg:hidden"><Icon name="menu" /></button>
          <Search />
          <span className="ml-auto hidden items-center gap-2 rounded-full bg-mist px-3 py-1.5 text-xs font-semibold text-steel sm:flex">
            <span className={`size-2 rounded-full ${edited ? "bg-emerald-500" : "bg-tan"}`} />
            {edited ? "Edits saved in this browser" : "Original content"}
          </span>
          <div className="ml-auto sm:ml-0"><NoticeBell to="admin" href="/admin/team-requests" /></div>
          <Link href="/" className="flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white hover:bg-steel">View site <Icon name="external" className="size-4" /></Link>
        </header>
        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
