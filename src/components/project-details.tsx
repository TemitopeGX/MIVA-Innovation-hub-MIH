"use client";

import { useId } from "react";
import type { Project } from "@/lib/data";
import { useSaved } from "@/lib/use-saved";
import DetailDialog from "./detail-dialog";
import { Badge, btn } from "./ui";

const tone = { "In Progress": "red", Planned: "tan", Completed: "navy" } as const;
const heading = "mt-8 text-lg font-bold md:text-xl";

export default function ProjectDetails({ project, onClose }: { project: Project; onClose: () => void }) {
  const titleId = useId();
  const [joined, setJoined] = useSaved<string[]>("projects", []);
  const member = joined.includes(project.name);
  const done = project.milestones.filter(([, complete]) => complete).length;
  const progress = Math.round((done / project.milestones.length) * 100);

  return (
    <DetailDialog
      image={project.image(1600)}
      labelledBy={titleId}
      onClose={onClose}
      action={
        project.status === "Completed" ? (
          <p className="py-3 text-center font-semibold text-slate">This project is complete</p>
        ) : (
          <button type="button" aria-pressed={member} onClick={() => setJoined(member ? joined.filter((n) => n !== project.name) : [...joined, project.name])} className={`w-full ${member ? btn.navy : btn.red}`}>
            {member ? "✓ You've joined (tap to leave)" : "Join this project"}
          </button>
        )
      }
    >
      <div className="md:pr-10">
        <Badge tone={tone[project.status as keyof typeof tone]}>{project.status}</Badge>
        <h2 id={titleId} className="mt-2 text-[28px] leading-tight font-bold tracking-tight md:text-5xl">{project.name}</h2>
        <p className="mt-2 font-semibold">{project.team}</p>
      </div>
      <p className="mt-4 leading-relaxed text-slate md:text-lg">{project.about}</p>

      <div className="mt-7 rounded-2xl bg-mist p-5">
        <div className="flex justify-between text-sm font-semibold">
          <span>Progress</span>
          <span>{done} of {project.milestones.length} milestones</span>
        </div>
        <div role="progressbar" aria-label="Project progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} className="mt-3 h-2 overflow-hidden rounded-full bg-white">
          <div className="h-full rounded-full bg-red" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <h3 className={heading}>Milestones</h3>
      <ul className="mt-3 divide-y divide-line">
        {project.milestones.map(([label, complete]) => (
          <li key={label} className="flex items-center gap-4 py-3">
            <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold ${complete ? "bg-navy text-white" : "border border-navy/20"}`}>{complete ? "✓" : ""}</span>
            {label}
            <span className="ml-auto text-sm text-slate">{complete ? "Done" : "To do"}</span>
          </li>
        ))}
      </ul>

      {[["Built with", project.stack], ["Roles on the team", project.roles]].map(([title, items]) => (
        <div key={title as string}>
          <h3 className={heading}>{title as string}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {(items as string[]).map((item) => (
              <li key={item} className="rounded-full border border-navy/15 px-4 py-2 text-sm font-semibold">{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </DetailDialog>
  );
}
