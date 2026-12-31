import type { Metadata } from "next";
import { container, PageHeader } from "@/components/ui";
import AdminPanel from "./panel";

export const metadata: Metadata = { title: "Admin" };

export default function Admin() {
  return (
    <>
      <PageHeader eyebrow="Admin" title="Admin panel" text="Manage events, projects, sessions and members." />
      <div className={`${container} py-14 pb-24`}>
        <AdminPanel />
      </div>
    </>
  );
}
