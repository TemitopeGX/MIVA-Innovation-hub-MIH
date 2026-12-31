"use client";

import { useState } from "react";
import { useLive } from "@/lib/content";
import { useSaved } from "@/lib/use-saved";
import { panel } from "./dashboard-ui";
import EventRow from "./event-row";

export default function MyEvents() {
  const [rsvps] = useSaved<number[]>("rsvps", []);
  const { events } = useLive();
  const [mine, setMine] = useState(false);
  const list = mine ? events.filter((e) => rsvps.includes(e.id)) : events;

  return (
    <>
      <div className="mb-4 flex w-fit rounded-full bg-white p-1">
        {[["All events", false], ["Attending", true]].map(([label, value]) => (
          <button key={String(label)} type="button" aria-pressed={mine === value} onClick={() => setMine(value as boolean)} className="rounded-full px-5 py-2 text-sm font-semibold aria-pressed:bg-navy aria-pressed:text-white">{label}</button>
        ))}
      </div>
      <div className={panel}>
        {list.length ? (
          <ul className="[&>li:last-child]:border-0">{list.map((e) => <EventRow key={e.id} event={e} />)}</ul>
        ) : (
          <p className="py-10 text-center text-slate">You haven&apos;t RSVP&apos;d to anything yet.</p>
        )}
      </div>
    </>
  );
}
