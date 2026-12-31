import type { Metadata } from "next";
import { LeadMembers } from "@/components/team/views";

export const metadata: Metadata = { title: "Team members" };

export default function Page() {
  return <LeadMembers />;
}
