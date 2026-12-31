"use client";

import Link from "next/link";
import { useContent } from "@/lib/content";

// The teams on the home page, so one added in /admin shows up here too.
export default function TeamList() {
  const { teams } = useContent().content;
  return (
    <ul className="border-t border-navy/15">
      {teams.map(({ id, name, description, tools }) => (
        <li key={id} className="border-b border-navy/15">
          <Link href="/register" className="group grid items-center gap-3 py-8 lg:grid-cols-12">
            <h3 className="text-2xl font-bold tracking-tight group-hover:text-red md:text-3xl lg:col-span-4">{name}</h3>
            <p className="text-slate lg:col-span-4">{description}</p>
            <p className="text-sm font-semibold lg:col-span-3">{tools}</p>
            <span aria-hidden className="hidden size-12 place-items-center justify-self-end rounded-full border border-navy/20 transition group-hover:border-red group-hover:bg-red group-hover:text-white lg:grid">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
