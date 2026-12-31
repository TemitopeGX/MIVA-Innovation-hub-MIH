import type { Metadata } from "next";
import Collection from "@/components/admin/collection";

export const metadata: Metadata = { title: "Admin: Projects" };

export default function Page() {
  return <Collection kind="projects" />;
}
