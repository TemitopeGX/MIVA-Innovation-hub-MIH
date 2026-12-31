"use client";

import { useState } from "react";
import type { HubEvent } from "@/lib/data";
import { useRsvp } from "@/lib/use-rsvp";
import EventDetails from "./event-details";
import { Badge, btn } from "./ui";

const part = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

export default function EventRow({ event }: { event: HubEvent }) {
  const [going, toggle] = useRsvp(event.id);
  const [open, setOpen] = useState(false);
  return (
    <li className="group relative grid grid-cols-[88px_1fr] items-center gap-x-6 gap-y-5 border-b border-line py-8 md:grid-cols-[120px_1fr_auto] md:gap-x-10">
      <p className="text-center">
        <span className="block text-5xl font-bold tracking-tight md:text-6xl">{part(event.date, { day: "2-digit" })}</span>
        <span className="text-sm font-semibold text-red-dark">{part(event.date, { month: "short", year: "numeric" })}</span>
      </p>
      <div>
        <Badge tone="red">{event.type} · {part(event.date, { weekday: "long" })}</Badge>
        <h3 className="mt-2 text-2xl font-bold tracking-tight">
          {/* The ::after stretches this button over the whole row. */}
          <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className="text-left group-hover:text-red after:absolute after:inset-0">{event.title}</button>
        </h3>
        <p className="mt-1 text-slate">{event.description}</p>
        <p aria-hidden className="mt-2 text-sm font-semibold text-red-dark">View details →</p>
      </div>
      <button type="button" aria-pressed={going} onClick={toggle} className={`relative z-10 col-start-2 justify-self-start md:col-start-3 ${going ? btn.navy : btn.outline}`}>
        {going ? "✓ Attending" : "RSVP"}
      </button>
      {open && <EventDetails event={event} onClose={() => setOpen(false)} />}
    </li>
  );
}
