"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./logo";
import { container } from "./ui";

const nav = [
  ["Events", "/events"],
  ["Projects", "/projects"],
  ["Calendar", "/calendar"],
  ["Sign in", "/signin"],
];

export default function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 pt-3">
      <div className={container}>
      <div className="relative flex h-[72px] items-center justify-between rounded-full border border-line bg-white/90 pr-3 pl-6 shadow-[0_4px_16px_-14px_rgba(10,49,80,0.18)] backdrop-blur">
        <Link href="/" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <button type="button" className="rounded-full border border-line px-4 py-2 text-sm font-semibold md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-[80px] flex-col gap-1 rounded-3xl border border-line bg-white p-3 md:static md:flex md:flex-row md:items-center lg:gap-2 md:border-0 md:bg-transparent md:p-0`}>
          {nav.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={path === href ? "page" : undefined}
              className="rounded-full px-4 py-2.5 text-sm font-semibold hover:bg-mist aria-[current=page]:bg-navy aria-[current=page]:text-white"
            >
              {label}
            </Link>
          ))}
          <Link href="/register" onClick={() => setOpen(false)} className="flex items-center justify-center rounded-full bg-red px-5 py-3 text-sm font-bold text-white hover:bg-red-dark md:ml-2">
              Join the Hub
            </Link>
        </nav>
      </div>
      </div>
    </header>
  );
}
