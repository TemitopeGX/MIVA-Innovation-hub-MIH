"use client";

import { projects } from "@/lib/data";
import { useSaved } from "@/lib/use-saved";
import { panel } from "./dashboard-ui";
import { Badge, btn } from "./ui";

export default function MyProjects() {
  const [joined, setJoined] = useSaved<string[]>("projects", []);

  return (
    <ul className="space-y-4">
      {projects.map((p) => {
        const member = joined.includes(p.name);
        return (
          <li key={p.name} className={`${panel} flex flex-wrap items-center gap-6`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image(300)} alt="" className="h-24 w-36 rounded-xl object-cover" />
            <div className="min-w-56 flex-1">
              <Badge tone={p.status === "In Progress" ? "red" : "tan"}>{p.status}</Badge>
              <h2 className="mt-1 text-xl font-bold">{p.name}</h2>
              <p className="text-sm text-slate">{p.description}</p>
            </div>
            {p.status === "Completed" ? (
              <span className="text-sm font-semibold text-slate">Closed</span>
            ) : (
              <button type="button" aria-pressed={member} onClick={() => setJoined(member ? joined.filter((n) => n !== p.name) : [...joined, p.name])} className={member ? btn.navy : btn.outline}>
                {member ? "✓ Joined" : "Join project"}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
