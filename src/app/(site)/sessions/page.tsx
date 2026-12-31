import type { Metadata } from "next";
import { container, PageHeader } from "@/components/ui";
import SessionGrid from "@/components/session-grid";

export const metadata: Metadata = { title: "Recorded sessions" };

export default function Sessions() {
  return (
    <>
      <PageHeader eyebrow="Library" title="Recorded sessions" text="Catch up on past workshops and meetings whenever it suits you." />
      <div className={`${container} py-14 pb-24`}>
        <SessionGrid />
      </div>
    </>
  );
}
