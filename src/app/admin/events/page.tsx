import type { Metadata } from "next";
import Collection from "@/components/admin/collection";

export const metadata: Metadata = { title: "Admin: Events" };

export default function Page() {
  return <Collection kind="events" />;
}
