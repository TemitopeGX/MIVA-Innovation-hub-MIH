import type { Metadata } from "next";
import { ProjectGrid } from "@/components/content-lists";
import { container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <PageHeader eyebrow="Projects" title="What we're building" text="Current, planned and completed work at the Hub." />
      <div className={`${container} py-14 pb-24`}>
        <ProjectGrid className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3" />
      </div>
    </>
  );
}
