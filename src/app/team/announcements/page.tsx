import type { Metadata } from "next";
import { LeadList } from "@/components/team/views";

export const metadata: Metadata = { title: "Team announcements" };

export default function Page() {
  return <LeadList kind="announcements" />;
}
