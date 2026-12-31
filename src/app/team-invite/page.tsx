import type { Metadata } from "next";
import { TeamInvite } from "@/components/team/auth";

export const metadata: Metadata = { title: "Accept your invite" };

export default function Page() {
  return <TeamInvite />;
}
