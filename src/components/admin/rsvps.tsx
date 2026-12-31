"use client";

import { useState } from "react";
import { useContent } from "@/lib/content";
import { formatDate, type Rsvp } from "@/lib/data";
import { btn } from "../ui";
import { card, CardHead, PageHead, Pill } from "./ui";

// A leading = + - or @ would run as a formula in a spreadsheet, so it is quoted.
const cell = (value: string) => `"${value.replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`;

export default function Rsvps() {
  const { content, save } = useContent();
  const { events, rsvps } = content;
  const [picked, setPicked] = useState<number | null>(null);
  const event = events.find((e) => e.id === picked) ?? events[0];
  const list = rsvps.filter((r) => r.eventId === event?.id);
  const count = (status: Rsvp["status"]) => list.filter((r) => r.status === status).length;
  const mark = (id: number, status: Rsvp["status"]) => save("rsvps", rsvps.map((r) => (r.id === id ? { ...r, status: r.status === status ? "Going" : status } : r)));

  function download() {
    const rows = [["Name", "Email", "Status"], ...list.map((r) => [r.name, r.email, r.status])];
    const url = URL.createObjectURL(new Blob([rows.map((row) => row.map(cell).join(",")).join("\n")], { type: "text/csv" }));
    Object.assign(document.createElement("a"), { href: url, download: "attendees.csv" }).click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <PageHead title="RSVPs" text="Who is coming to each event, and who turned up. Sample attendees for now.">
        <button type="button" className={btn.navy} onClick={download} disabled={!list.length}>Download CSV</button>
      </PageHead>
      {!event ? (
        <p className={`${card} py-16 text-center text-slate`}>No events yet.</p>
      ) : (
        <div className="grid items-start gap-5 xl:grid-cols-[320px_1fr]">
          <nav aria-label="Events" className={`${card} flex gap-1 overflow-x-auto p-2 xl:flex-col`}>
            {events.map((e) => (
              <button key={e.id} type="button" aria-current={e.id === event.id ? "true" : undefined} onClick={() => setPicked(e.id)} className="w-60 shrink-0 rounded-xl px-3 py-2.5 text-left hover:bg-mist aria-[current=true]:bg-navy aria-[current=true]:text-white xl:w-full">
                <span className="block truncate text-sm font-semibold">{e.title}</span>
                <span className="block text-xs opacity-70">{formatDate(e.date)} · {rsvps.filter((r) => r.eventId === e.id).length} RSVPs</span>
              </button>
            ))}
          </nav>
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-4">
              {[["RSVPs", list.length], ["Attended", count("Attended")], ["No show", count("No show")]].map(([label, value]) => (
                <div key={label} className={`${card} p-4`}>
                  <p className="text-sm font-semibold text-slate">{label}</p>
                  <p className="text-3xl font-bold">{value}</p>
                </div>
              ))}
            </div>
            <section className={card}>
              <CardHead title={event.title} text="Mark attendance on the day" />
              <ul className="divide-y divide-line">
                {list.map((r) => (
                  <li key={r.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
                    <div className="min-w-40 flex-1">
                      <p className="text-sm font-semibold">{r.name}</p>
                      <p className="text-xs text-slate">{r.email}</p>
                    </div>
                    <Pill>{r.status}</Pill>
                    <div className="flex gap-2">
                      {(["Attended", "No show"] as const).map((s) => (
                        <button key={s} type="button" aria-pressed={r.status === s} onClick={() => mark(r.id, s)} className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white">{s}</button>
                      ))}
                    </div>
                  </li>
                ))}
                {!list.length && <li className="py-12 text-center text-slate">No RSVPs for this event yet.</li>}
              </ul>
            </section>
          </div>
        </div>
      )}
    </>
  );
}
