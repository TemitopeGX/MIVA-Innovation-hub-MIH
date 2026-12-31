import type { Metadata } from "next";
import EventRow from "@/components/event-row";
import { container, PageHeader } from "@/components/ui";
import { events } from "@/lib/data";

export const metadata: Metadata = { title: "Events" };

export default function Events() {
  return (
    <>
      <PageHeader eyebrow="Events" title="Upcoming events" text="Workshops, meetups and kickoffs. RSVP so organisers know who is coming." />
      <ul className={`${container} pb-24`}>
        {events.map((e) => <EventRow key={e.id} event={e} />)}
      </ul>
    </>
  );
}
