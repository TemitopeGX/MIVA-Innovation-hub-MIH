import Link from "next/link";
import type { ReactNode } from "react";

const paths = {
  overview: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z",
  events: "M5 5h14v15H5zM5 10h14M9 3v4M15 3v4",
  projects: "M3 7h7l2 2h9v10H3z",
  sessions: "M4 6h16v12H4zM10 9l5 3-5 3z",
  members: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-6 12-6 12 0M16 6a3 3 0 0 1 0 5M18 15c2 1 3 2 3 5",
  settings: "M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5",
  plus: "M12 5v14M5 12h14",
  edit: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  trash: "M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10 11v5M14 11v5",
  up: "M12 19V5M6 11l6-6 6 6",
  down: "M12 5v14M6 13l6 6 6-6",
  external: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
  table: "M4 5h16v14H4zM4 10h16M4 15h16M10 5v14",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  check: "M5 12l5 5L20 7",
  alert: "M12 4 2 20h20zM12 10v4M12 17v1",
  menu: "M4 7h16M4 12h16M4 17h16",
  announce: "M4 10v4h3l8 4V6l-8 4zM18 9a4 4 0 0 1 0 6M8 14v5",
  ticket: "M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v10",
  inbox: "M4 5h16v14H4zM4 13h5l1 3h4l1-3h5",
};
export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`${className} shrink-0 fill-none stroke-current stroke-[1.7]`}>
      <path d={paths[name]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const card = "rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(10,49,80,0.04)]";
export const iconButton = "grid size-9 place-items-center rounded-lg border border-line text-steel hover:border-navy hover:text-navy disabled:opacity-30";

export function CardHead({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
      <div>
        <h2 className="font-bold">{title}</h2>
        {text && <p className="text-sm text-slate">{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHead({ title, text, children, root = ["Admin", "/admin"] }: { title: string; text: string; children?: ReactNode; root?: [label: string, href: string] }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs font-semibold text-slate">
          <Link href={root[1]} className="hover:text-red">{root[0]}</Link> <span aria-hidden>/</span> <span className="text-red-dark">{title}</span>
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-[-0.03em]">{title}</h1>
        <p className="mt-1 text-slate">{text}</p>
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

const tones: Record<string, string> = {
  Event: "bg-red/10 text-red-dark",
  Workshop: "bg-navy/10 text-navy",
  Meetup: "bg-tan/25 text-[#6f5338]",
  "In Progress": "bg-red/10 text-red-dark",
  Planned: "bg-tan/25 text-[#6f5338]",
  Completed: "bg-emerald-100 text-emerald-800",
  Active: "bg-emerald-100 text-emerald-800",
  Deactivated: "bg-slate/15 text-slate",
  Published: "bg-emerald-100 text-emerald-800",
  Draft: "bg-tan/25 text-[#6f5338]",
  Pending: "bg-tan/25 text-[#6f5338]",
  Approved: "bg-emerald-100 text-emerald-800",
  Declined: "bg-slate/15 text-slate",
  Going: "bg-navy/10 text-navy",
  Attended: "bg-emerald-100 text-emerald-800",
  "No show": "bg-red/10 text-red-dark",
  Admin: "bg-navy text-white",
  Member: "bg-navy/10 text-navy",
  "Has video": "bg-emerald-100 text-emerald-800",
  "No video": "bg-slate/15 text-slate",
  "To do": "bg-slate/15 text-slate",
  "In progress": "bg-tan/25 text-[#6f5338]",
  Done: "bg-emerald-100 text-emerald-800",
  Invited: "bg-tan/25 text-[#6f5338]",
};

export function Pill({ children }: { children: string }) {
  return <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${tones[children] ?? "bg-mist text-steel"}`}>{children}</span>;
}

export function Bar({ value, label }: { value: number; label: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-mist">
      <div className="h-full rounded-full bg-red" style={{ width: `${value}%` }} />
    </div>
  );
}

export const progressOf = (milestones: { done: boolean }[]) => Math.round((milestones.filter((m) => m.done).length / (milestones.length || 1)) * 100);
