"use client";

import Link from "next/link";
import { useContent } from "@/lib/content";
import { formatDate } from "@/lib/data";
import { useSaved } from "@/lib/use-saved";
import { Dropdown } from "./dashboard-header";

export function BellIcon({ unread }: { unread: boolean }) {
  return (
    <span className="relative grid size-8 place-items-center">
      <svg aria-hidden viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.7]"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      {unread && <span className="absolute top-0.5 right-0.5 size-2.5 rounded-full border-2 border-white bg-red" />}
    </span>
  );
}

// Team notifications for the admin ("admin") or one team's lead ("team:<id>").
export default function NoticeBell({ to, href }: { to: string; href: string }) {
  const { notices } = useContent().content;
  const [seen, setSeen] = useSaved<number>(`seen:${to}`, 0);
  const mine = notices.filter((n) => n.to === to);
  const unread = mine.filter((n) => n.id > seen).length;

  return (
    <Dropdown label={unread ? `Notifications, ${unread} unread` : "Notifications"} button={<BellIcon unread={unread > 0} />}>
      <div className="flex items-center justify-between px-3 py-2">
        <p className="font-bold">Notifications</p>
        {unread > 0 && <button type="button" onClick={() => setSeen(mine[0].id)} className="text-xs font-semibold text-red-dark hover:underline">Mark all read</button>}
      </div>
      {mine.slice(0, 5).map((n) => (
        <Link key={n.id} href={href} className="block rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-mist">
          {n.text}
          <span className="block text-xs font-normal text-slate">{formatDate(n.date)}</span>
        </Link>
      ))}
      {!mine.length && <p className="px-3 py-2.5 text-sm text-slate">Nothing yet.</p>}
    </Dropdown>
  );
}
