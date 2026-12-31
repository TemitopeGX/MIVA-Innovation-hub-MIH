import { projects } from "@/lib/data";
import { Badge } from "./ui";

const tone = { "In Progress": "red", Planned: "tan", Completed: "navy" } as const;

export default function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="group">
      <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-mist">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.image(800)} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="mt-6">
        <Badge tone={tone[project.status as keyof typeof tone]}>{project.status}</Badge>
        <h3 className="mt-3 text-2xl font-bold tracking-tight">{project.name}</h3>
        <p className="mt-2 leading-relaxed text-slate">{project.description}</p>
        <p className="mt-4 text-sm font-semibold">{project.team}</p>
      </div>
    </article>
  );
}
