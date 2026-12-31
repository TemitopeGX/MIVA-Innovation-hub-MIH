"use client";

import { useState } from "react";
import type { Project } from "@/lib/data";
import ProjectDetails from "./project-details";
import { Badge } from "./ui";

const tone = { "In Progress": "red", Planned: "tan", Completed: "navy" } as const;

export default function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="group relative">
      <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-mist">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.image} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="mt-6">
        <Badge tone={tone[project.status]}>{project.status}</Badge>
        <h3 className="mt-3 text-2xl font-bold tracking-tight">
          {/* The ::after stretches this button over the whole card. */}
          <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className="text-left group-hover:text-red after:absolute after:inset-0">{project.name}</button>
        </h3>
        <p className="mt-2 leading-relaxed text-slate">{project.description}</p>
        <p className="mt-4 text-sm font-semibold">{project.team}</p>
        <p aria-hidden className="mt-3 text-sm font-semibold text-red-dark">View details →</p>
      </div>
      {open && <ProjectDetails project={project} onClose={() => setOpen(false)} />}
    </article>
  );
}
