"use client";

import { useEffect, useId, useRef } from "react";
import { eventDetails, formatDate, type HubEvent } from "@/lib/data";
import { useRsvp } from "@/lib/use-rsvp";
import { Badge, btn } from "./ui";

export default function EventDetails({ event, onClose }: { event: HubEvent; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [going, toggle] = useRsvp(event.id);
  const info = eventDetails(event);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      // A click on the dialog element itself is a click on the backdrop.
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      // Phones: a sheet rising from the bottom edge. md and up: a large centred landscape window.
      className="sheet mx-0 mt-auto mb-0 h-[92dvh] max-h-none w-full max-w-none overflow-hidden rounded-t-[28px] bg-white p-0 text-left text-navy backdrop:bg-navy-deep/70 md:m-auto md:h-[min(860px,92dvh)] md:w-[min(1400px,calc(100%-48px))] md:rounded-[32px]"
    >
      <div className="flex h-full flex-col">
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain md:grid md:grid-cols-2 md:grid-rows-[minmax(0,1fr)] md:overflow-hidden">
          <div className="relative h-60 md:h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={info.image(1600)} alt="" className="absolute inset-0 size-full object-cover" />
            <span aria-hidden className="absolute top-3 left-1/2 h-1.5 w-12 -translate-x-1/2 rounded-full bg-white/80 md:hidden" />
          </div>
          <div className="relative -mt-6 rounded-t-3xl bg-white px-5 pt-6 pb-8 md:mt-0 md:min-h-0 md:overflow-y-auto md:rounded-none md:px-12 md:pt-12 md:pb-32">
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
          </div>
        </div>
        <div className="border-t border-line bg-white px-5 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] md:absolute md:right-0 md:bottom-0 md:w-1/2 md:px-12 md:py-5">
          <button type="button" aria-pressed={going} onClick={toggle} className={`w-full ${going ? btn.navy : btn.red}`}>
            {going ? "✓ You're attending (tap to cancel)" : "RSVP: I'm attending"}
          </button>
        </div>
      </div>
      <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="absolute top-4 right-4 grid size-11 place-items-center rounded-full border border-line bg-white shadow md:top-6 md:right-6">✕</button>
    </dialog>
  );
}
