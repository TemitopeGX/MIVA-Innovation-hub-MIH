import type { Metadata } from "next";
import { container, PageHeader } from "@/components/ui";
import CalendarView from "@/components/calendar-view";

export const metadata: Metadata = { title: "Calendar" };

export default function Calendar() {
  return (
    <>
      <PageHeader eyebrow="Schedule" title="Calendar" text="Everything the Hub has planned, by month, week or list." />
      <div className={`${container} py-14 pb-24`}>
        <CalendarView />
      </div>
    </>
  );
}
