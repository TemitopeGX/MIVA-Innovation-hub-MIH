import type { Metadata } from "next";
import TeamOverview from "@/components/team/overview";

export const metadata: Metadata = { title: "Team overview" };

export default function Page() {
  return <TeamOverview />;
}
