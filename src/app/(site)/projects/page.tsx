import type { Metadata } from "next";
import ProjectCard from "@/components/project-card";
import { container, PageHeader } from "@/components/ui";
import { projects } from "@/lib/data";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <PageHeader eyebrow="Projects" title="What we're building" text="Current, planned and completed work at the Hub." />
      <div className={`${container} grid gap-x-6 gap-y-14 py-14 pb-24 md:grid-cols-2 lg:grid-cols-3`}>
        {projects.map((p) => <ProjectCard key={p.name} name={p.name} />)}
      </div>
    </>
  );
}
