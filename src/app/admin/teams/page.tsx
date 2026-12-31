import type { Metadata } from "next";
import { Teams } from "@/components/admin/teams";

export const metadata: Metadata = { title: "Admin: Teams" };

export default function Page() {
  return <Teams />;
}
