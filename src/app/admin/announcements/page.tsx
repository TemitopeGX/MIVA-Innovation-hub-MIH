import type { Metadata } from "next";
import Collection from "@/components/admin/collection";

export const metadata: Metadata = { title: "Admin: Announcements" };

export default function Page() {
  return <Collection kind="announcements" />;
}
