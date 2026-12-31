import type { Metadata } from "next";
import { EventList } from "@/components/content-lists";
import { container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Events" };

export default function Events() {
  return (
    <>
      <PageHeader eyebrow="Events" title="Upcoming events" text="Workshops, meetups and kickoffs. RSVP so organisers know who is coming." />
      <div className={`${container} pb-24`}>
        <EventList />
      </div>
    </>
  );
}
