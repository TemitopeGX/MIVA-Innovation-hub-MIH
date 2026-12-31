"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import DashboardHeader from "./dashboard-header";
import Logo from "./logo";

const nav = [
  ["Overview", "/dashboard", "M3 11 12 4l9 7v9h-6v-6H9v6H3z"],
  ["My team", "/dashboard/team", "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-6 12-6 12 0M16 6a3 3 0 0 1 0 5M18 15c2 1 3 2 3 5"],
  ["My events", "/dashboard/events", "M5 5h14v15H5zM5 10h14M9 3v4M15 3v4"],
  ["My projects", "/dashboard/projects", "M3 7h7l2 2h9v10H3z"],
  ["Sessions", "/dashboard/sessions", "M4 6h16v12H4zM10 9l5 3-5 3z"],
  ["Calendar", "/dashboard/calendar", "M5 5h14v15H5zM5 10h14M8 14h2M14 14h2"],
  ["Settings", "/dashboard/profile", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-5 15-5 16 0"],
];

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-mist lg:flex-row">
      <aside className={`${open ? "flex" : "hidden"} order-2 shrink-0 flex-col border-r border-line bg-white p-4 lg:sticky lg:top-0 lg:order-none lg:flex lg:h-screen lg:w-72`}>
        <Link href="/dashboard" className="hidden h-12 items-center px-2 lg:mb-8 lg:flex"><Logo hubOnly /></Link>
        <nav className="space-y-1">
          {nav.map(([label, href, icon]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href ? "page" : undefined} className="flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-semibold text-steel hover:bg-mist aria-[current=page]:bg-navy aria-[current=page]:text-white">
              <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[1.7]"><path d={icon} strokeLinejoin="round" strokeLinecap="round" /></svg>
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 border-t border-line pt-4 lg:mt-auto">
          <Link href="/" className="block rounded-xl px-4 py-3 text-sm font-semibold text-red-dark hover:bg-mist">Sign out</Link>
        </div>
      </aside>
      {/* On phones the header sits above the menu, so this wrapper dissolves into the column. */}
      <div className="contents lg:flex lg:min-w-0 lg:flex-1 lg:flex-col">
        <header className="sticky top-0 z-30 order-1 flex h-[72px] items-center gap-3 border-b border-line bg-white px-4 md:px-8">
          <button type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-full border border-line lg:hidden">{open ? "✕" : "☰"}</button>
          <Link href="/dashboard" className="lg:hidden"><Logo hubOnly /></Link>
          <DashboardHeader />
        </header>
        <main className="order-3 flex-1 p-4 md:p-8">{children}</main>
        <footer className="order-4 flex flex-wrap justify-between gap-2 border-t border-line px-4 py-5 text-sm text-slate md:px-8">
          <span>© Miva Innovation Hub · Demo data</span>
          <span className="flex gap-5"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/cookies">Cookies</Link></span>
        </footer>
      </div>
    </div>
  );
}
