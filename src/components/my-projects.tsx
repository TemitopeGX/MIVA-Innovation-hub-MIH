"use client";

import { useState } from "react";
import { useLive } from "@/lib/content";
import type { Project } from "@/lib/data";
import { useSaved } from "@/lib/use-saved";
import { panel } from "./dashboard-ui";
import ProjectDetails from "./project-details";
import { Badge, btn } from "./ui";

export default function MyProjects() {
  const [joined, setJoined] = useSaved<number[]>("joined", []);
  const { projects } = useLive();
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <ul className="space-y-4">
      {projects.map((p) => {
        const member = joined.includes(p.id);
        return (
          <li key={p.id} className={`${panel} flex flex-wrap items-center gap-6`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" className="h-24 w-36 rounded-xl object-cover" />
            <div className="min-w-56 flex-1">
              <Badge tone={p.status === "In Progress" ? "red" : "tan"}>{p.status}</Badge>
              <h2 className="mt-1 text-xl font-bold">
                <button type="button" aria-haspopup="dialog" onClick={() => setSelected(p)} className="text-left hover:text-red">{p.name}</button>
              </h2>
              <p className="text-sm text-slate">{p.description}</p>
              <button type="button" aria-haspopup="dialog" onClick={() => setSelected(p)} className="mt-2 text-sm font-semibold text-red-dark">View details →</button>
            </div>
            {p.status === "Completed" ? (
              <span className="text-sm font-semibold text-slate">Closed</span>
            ) : (
              <button type="button" aria-pressed={member} onClick={() => setJoined(member ? joined.filter((n) => n !== p.id) : [...joined, p.id])} className={member ? btn.navy : btn.outline}>
                {member ? "✓ Joined" : "Join project"}
              </button>
            )}
          </li>
        );
      })}
      {selected && <ProjectDetails project={selected} onClose={() => setSelected(null)} />}
    </ul>
  );
}
