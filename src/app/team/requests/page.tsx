import type { Metadata } from "next";
import { LeadRequests } from "@/components/team/views";

export const metadata: Metadata = { title: "Team requests" };

export default function Page() {
  return <LeadRequests />;
}
