import type { Metadata } from "next";
import { LeadDetails } from "@/components/team/views";

export const metadata: Metadata = { title: "Team details" };

export default function Page() {
  return <LeadDetails />;
}
