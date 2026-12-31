"use client";

import { useLive } from "@/lib/content";
import EventRow from "./event-row";
import ProjectCard from "./project-card";

export function EventList({ limit, className }: { limit?: number; className?: string }) {
  const content = useLive();
  const list = content.events.slice(0, limit);
  if (!list.length) return <p className={`${className ?? ""} py-12 text-slate`}>No events yet.</p>;
  return <ul className={className}>{list.map((e) => <EventRow key={e.id} event={e} />)}</ul>;
}

export function ProjectGrid({ className }: { className: string }) {
  const content = useLive();
  if (!content.projects.length) return <p className={`${className} text-slate`}>No projects yet.</p>;
  return <div className={className}>{content.projects.map((p) => <ProjectCard key={p.id} project={p} />)}</div>;
}
