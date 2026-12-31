import type { Metadata } from "next";
import { AdminTeamRequests } from "@/components/admin/teams";

export const metadata: Metadata = { title: "Admin: Team requests" };

export default function Page() {
  return <AdminTeamRequests />;
}
