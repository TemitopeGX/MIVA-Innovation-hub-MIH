import type { Metadata } from "next";
import Rsvps from "@/components/admin/rsvps";

export const metadata: Metadata = { title: "Admin: RSVPs" };

export default function Page() {
  return <Rsvps />;
}
