"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useLive } from "@/lib/content";
import { demoStudentEmail, formatDate } from "@/lib/data";
import { useProfile } from "@/lib/profile";
import { useMyTeam } from "@/lib/teams";
import { useSaved } from "@/lib/use-saved";
import Avatar from "./avatar";
import { BellIcon } from "./notice-bell";

export function Dropdown({ label, button, children }: { label: string; button: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const escape = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button type="button" aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-11 items-center gap-2 rounded-full px-1.5 hover:bg-mist">
        {button}
      </button>
      {open && (
        // Following a link inside the menu closes it.
        <div onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)} className="absolute top-14 right-0 z-40 w-72 rounded-2xl border border-line bg-white p-2 shadow-[0_16px_40px_-20px_rgba(10,49,80,0.3)]">
          {children}
        </div>
      )}
    </div>
  );
}

const item = "block rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-mist";

export default function DashboardHeader() {
  const [profile] = useProfile();
  const [seen, setSeen] = useSaved<string[]>("notifications-seen", []);
  const { announcements, events, notices: teamNotices } = useLive();
  const { team } = useMyTeam();
  const notices = [
    ...teamNotices.filter((n) => n.to === `member:${demoStudentEmail}`).map((n) => ({ id: `n${n.id}`, title: n.text, date: n.date, href: "/dashboard/team" })),
    ...announcements.filter((a) => a.audience !== "Admins" && (!a.teamId || a.teamId === team?.id)).map((a) => ({ id: `a${a.id}`, title: a.title, date: a.date, href: a.teamId ? "/dashboard/team" : "/dashboard" })).reverse(),
    ...events.map((e) => ({ id: `e${e.id}`, title: e.title, date: e.date, href: "/dashboard/events" })),
  ].slice(0, 4);
  const read = notices.every((n) => seen.includes(n.id));

  return (
    <div className="ml-auto flex items-center gap-2">
      <Dropdown
        label={read ? "Notifications" : `Notifications, ${notices.filter((n) => !seen.includes(n.id)).length} unread`}
        button={<BellIcon unread={!read} />}
      >
        <div className="flex items-center justify-between px-3 py-2">
          <p className="font-bold">Notifications</p>
          {!read && <button type="button" onClick={() => setSeen(notices.map((n) => n.id))} className="text-xs font-semibold text-red-dark hover:underline">Mark all read</button>}
        </div>
        {notices.map((e) => (
          <Link key={e.id} href={e.href} className={item}>
            {e.title}
            <span className="block text-xs font-normal text-slate">{formatDate(e.date)}</span>
          </Link>
        ))}
      </Dropdown>

      <Dropdown
        label="Account menu"
        button={
          <>
            <Avatar name={profile.name} photo={profile.photo} className="size-9 text-xs" />
            <span className="hidden text-sm font-semibold sm:block">{profile.name}</span>
            <span aria-hidden className="pr-1 text-xs text-slate">▼</span>
          </>
        }
      >
        <div className="border-b border-line px-3 py-2.5">
          <p className="text-sm font-bold">{profile.name}</p>
          <p className="text-xs text-slate">{demoStudentEmail}</p>
        </div>
        <Link href="/dashboard/profile" className={`${item} mt-1`}>Profile and settings</Link>
        <Link href="/" className={item}>Back to website</Link>
        <Link href="/" className={`${item} text-red-dark`}>Sign out</Link>
      </Dropdown>
    </div>
  );
}
