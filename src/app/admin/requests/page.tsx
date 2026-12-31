import type { Metadata } from "next";
import Requests from "@/components/admin/requests";

export const metadata: Metadata = { title: "Admin: Join requests" };

export default function Page() {
  return <Requests />;
}
