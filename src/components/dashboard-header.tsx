"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useLive } from "@/lib/content";
import { formatDate } from "@/lib/data";
import { useProfile } from "@/lib/profile";
import { useSaved } from "@/lib/use-saved";
import Avatar from "./avatar";

function Dropdown({ label, button, children }: { label: string; button: ReactNode; children: ReactNode }) {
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
  const [read, setRead] = useSaved("notifications-read", false);
  const { announcements, events } = useLive();
  const notices = [
    ...announcements.filter((a) => a.audience !== "Admins").map((a) => ({ id: `a${a.id}`, title: a.title, date: a.date, href: "/dashboard" })).reverse(),
    ...events.map((e) => ({ id: `e${e.id}`, title: e.title, date: e.date, href: "/dashboard/events" })),
  ].slice(0, 4);

  return (
    <div className="ml-auto flex items-center gap-2">
      <Dropdown
        label={read ? "Notifications" : `Notifications, ${notices.length} unread`}
        button={
          <span className="relative grid size-8 place-items-center">
            <svg aria-hidden viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.7]"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {!read && <span className="absolute top-0.5 right-0.5 size-2.5 rounded-full border-2 border-white bg-red" />}
          </span>
        }
      >
        <div className="flex items-center justify-between px-3 py-2">
          <p className="font-bold">Notifications</p>
          {!read && <button type="button" onClick={() => setRead(true)} className="text-xs font-semibold text-red-dark hover:underline">Mark all read</button>}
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
          <p className="text-xs text-slate">member@example.com</p>
        </div>
        <Link href="/dashboard/profile" className={`${item} mt-1`}>Profile and settings</Link>
        <Link href="/" className={item}>Back to website</Link>
        <Link href="/" className={`${item} text-red-dark`}>Sign out</Link>
      </Dropdown>
    </div>
  );
}
