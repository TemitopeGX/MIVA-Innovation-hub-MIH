"use client";

import { useState } from "react";
import { useLive } from "@/lib/content";
import { formatDate, type HubEvent } from "@/lib/data";
import EventDetails from "./event-details";

const views = ["Month", "Week", "List"] as const;
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const iso = (date: Date) => date.toISOString().slice(0, 10);
const monthName = (date: Date) => new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(date);
const addDays = (date: Date, days: number) => new Date(date.getTime() + days * 86_400_000);
const mondayOf = (date: Date) => addDays(date, -((date.getUTCDay() + 6) % 7));

function Day({ date, events, muted, onSelect }: { date: string; events: HubEvent[]; muted?: boolean; onSelect: (event: HubEvent) => void }) {
  return (
    <div className={`min-h-28 p-2 md:min-h-32 md:p-3 ${muted ? "bg-mist/60" : "bg-white"}`}>
      <p className={`text-sm font-bold ${muted ? "text-slate/50" : "text-slate"}`}>{Number(date.slice(8))}</p>
      {events.filter((e) => e.date === date).map((e) => (
        <button key={e.id} type="button" aria-haspopup="dialog" onClick={() => onSelect(e)} className="mt-2 block w-full rounded-lg bg-navy px-3 py-2 text-left text-xs font-semibold break-words text-white hover:bg-red">{e.title}</button>
      ))}
    </div>
  );
}

export default function CalendarView() {
  const { events, settings } = useLive();
  const months = settings.calendarMonths;
  const [startYear, startMonth] = settings.calendarStart.split("-").map(Number);
  const monthStart = (offset: number) => new Date(Date.UTC(startYear, startMonth - 1 + offset, 1));
  const [view, setView] = useState<(typeof views)[number]>("Month");
  const [monthAt, setMonthAt] = useState(0);
  const [weekAt, setWeekAt] = useState(1);
  const [selected, setSelected] = useState<HubEvent | null>(null);

  const end = iso(addDays(monthStart(months), -1));
  const firstMonday = mondayOf(monthStart(0));
  const weeks = Math.floor((mondayOf(new Date(end)).getTime() - firstMonday.getTime()) / (7 * 86_400_000)) + 1;
  const month = Math.min(monthAt, months - 1);
  const week = Math.min(weekAt, weeks - 1);

  const first = monthStart(month);
  const gridStart = mondayOf(first);
  const cells = Math.ceil((((first.getUTCDay() + 6) % 7) + addDays(monthStart(month + 1), -1).getUTCDate()) / 7) * 7;
  const weekStart = addDays(firstMonday, week * 7);
  const inRange = events.filter((e) => e.date >= iso(monthStart(0)) && e.date <= end);

  const title =
    view === "Month" ? monthName(first)
    : view === "Week" ? `${formatDate(iso(weekStart))} – ${formatDate(iso(addDays(weekStart, 6)))}`
    : `${monthName(monthStart(0))} – ${monthName(monthStart(months - 1))}`;
  const [at, setAt, total] = view === "Week" ? [week, setWeekAt, weeks] as const : [month, setMonthAt, months] as const;
  const arrow = "grid size-10 place-items-center rounded-full border border-navy/15 hover:border-navy disabled:opacity-30 disabled:hover:border-navy/15";

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {view !== "List" && (
            <>
              <button type="button" className={arrow} disabled={at === 0} onClick={() => setAt(at - 1)} aria-label={`Previous ${view.toLowerCase()}`}>←</button>
              <button type="button" className={arrow} disabled={at === total - 1} onClick={() => setAt(at + 1)} aria-label={`Next ${view.toLowerCase()}`}>→</button>
            </>
          )}
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
        </div>
        <div className="flex rounded-full bg-mist p-1">
          {views.map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className="rounded-full px-5 py-2 text-sm font-semibold aria-pressed:bg-navy aria-pressed:text-white">{v}</button>
          ))}
        </div>
      </div>
      {view === "List" ? (
        <ul className="mt-6 divide-y divide-line rounded-3xl border border-line bg-white">
          {inRange.map((e) => (
            <li key={e.id}>
              <button type="button" aria-haspopup="dialog" onClick={() => setSelected(e)} className="group flex w-full flex-wrap justify-between gap-2 px-6 py-5 text-left">
                <span className="font-semibold group-hover:text-red">{e.title}</span>
                <span className="text-sm text-slate">{formatDate(e.date)} · {e.type}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <div className="grid min-w-[700px] grid-cols-7 gap-px overflow-hidden rounded-3xl border border-line bg-line">
            {weekdays.map((d) => <p key={d} className="bg-mist p-3 text-sm font-semibold text-slate">{d}</p>)}
            {Array.from({ length: view === "Week" ? 7 : cells }, (_, i) => {
              const date = addDays(view === "Week" ? weekStart : gridStart, i);
              return <Day key={iso(date)} events={events} onSelect={setSelected} date={iso(date)} muted={view === "Month" && date.getUTCMonth() !== first.getUTCMonth()} />;
            })}
          </div>
        </div>
      )}
      {selected && <EventDetails event={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
