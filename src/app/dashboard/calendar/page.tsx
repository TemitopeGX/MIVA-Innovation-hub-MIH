import type { Metadata } from "next";
import { Title } from "@/components/dashboard-ui";
import CalendarView from "@/components/calendar-view";

export const metadata: Metadata = { title: "Calendar" };

export default function Page() {
  return (
    <>
      <Title title="Calendar" text="What the Hub has planned." />
      <div className="rounded-2xl bg-white p-4 md:p-6">
        <CalendarView />
      </div>
    </>
  );
}
