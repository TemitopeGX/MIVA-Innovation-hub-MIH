import type { Metadata } from "next";
import Collection from "@/components/admin/collection";

export const metadata: Metadata = { title: "Admin: Members" };

export default function Page() {
  return <Collection kind="members" />;
}
