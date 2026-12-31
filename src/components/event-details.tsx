"use client";

import { useId } from "react";
import { eventDetails, formatDate, type HubEvent } from "@/lib/data";
import { useRsvp } from "@/lib/use-rsvp";
import DetailDialog from "./detail-dialog";
import { Badge, btn } from "./ui";

export default function EventDetails({ event, onClose }: { event: HubEvent; onClose: () => void }) {
  const titleId = useId();
  const [going, toggle] = useRsvp(event.id);
  const info = eventDetails(event);

  return (
    <DetailDialog
      image={info.image(1600)}
      labelledBy={titleId}
      onClose={onClose}
      action={
        <button type="button" aria-pressed={going} onClick={toggle} className={`w-full ${going ? btn.navy : btn.red}`}>
          {going ? "✓ You're attending (tap to cancel)" : "RSVP: I'm attending"}
        </button>
      }
    >
      <div className="md:pr-10">
        <Badge tone="red">{event.type}</Badge>
        <h2 id={titleId} className="mt-2 text-[28px] leading-tight font-bold tracking-tight md:text-5xl">{event.title}</h2>
      </div>
      <p className="mt-3 leading-relaxed text-slate md:mt-5 md:text-lg">{event.description} {info.about}</p>

      <dl className="mt-6 grid grid-cols-2 gap-2.5 md:mt-8 md:gap-3">
        {[["Date", formatDate(event.date)], ["Time", info.time], ["Venue", info.venue], ["Host", info.host]].map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-mist p-3.5 md:p-5">
            <dt className="text-xs font-semibold text-red-dark">{label}</dt>
            <dd className="mt-1 text-sm font-semibold md:text-base">{value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-8 text-lg font-bold md:text-xl">Agenda</h3>
      <ol className="mt-4">
        {info.agenda.map((item, i) => (
          <li key={item} className="relative flex gap-4 pb-5 last:pb-0 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span>
            <span className="pt-1">{item}</span>
          </li>
        ))}
      </ol>

      <h3 className="mt-8 text-lg font-bold md:text-xl">What to bring</h3>
      <p className="mt-1 text-slate">{info.bring}</p>
    </DetailDialog>
  );
}
