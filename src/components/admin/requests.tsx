"use client";

import { useState } from "react";
import { useContent } from "@/lib/content";
import type { JoinRequest } from "@/lib/data";
import { btn } from "../ui";
import { card, PageHead, Pill } from "./ui";

const tabs = ["Pending", "Approved", "Declined"] as const;

export default function Requests() {
  const { content, save } = useContent();
  const { projects, requests } = content;
  const [tab, setTab] = useState<JoinRequest["status"]>("Pending");
  const list = requests.filter((r) => r.status === tab);
  const set = (id: number, status: JoinRequest["status"]) => save("requests", requests.map((r) => (r.id === id ? { ...r, status } : r)));

  return (
    <>
      <PageHead title="Join requests" text="Members asking to join a project team. Sample requests for now." />
      <div className={`${card} mb-5 flex w-fit flex-wrap gap-1 p-2`}>
        {tabs.map((t) => (
          <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className="rounded-lg px-4 py-2 text-sm font-semibold aria-pressed:bg-navy aria-pressed:text-white">
            {t} <span className="opacity-60">{requests.filter((r) => r.status === t).length}</span>
          </button>
        ))}
      </div>
      {list.length ? (
        <ul className="grid gap-5 lg:grid-cols-2">
          {list.map((r) => (
            <li key={r.id} className={`${card} p-5`}>
              <div className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white">{r.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{r.name}</p>
                  <p className="truncate text-sm text-slate">{r.email}</p>
                </div>
                <Pill>{r.status}</Pill>
              </div>
              <p className="mt-4 text-sm font-semibold">{projects.find((p) => p.id === r.projectId)?.name ?? "Removed project"} · {r.role}</p>
              <p className="mt-2 rounded-xl bg-mist p-3 text-sm text-slate">{r.note}</p>
              <div className="mt-4 flex gap-3">
                {r.status !== "Approved" && <button type="button" className={btn.navy} onClick={() => set(r.id, "Approved")}>Approve</button>}
                {r.status !== "Declined" && <button type="button" className={btn.outline} onClick={() => set(r.id, "Declined")}>Decline</button>}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className={`${card} py-16 text-center text-slate`}>No {tab.toLowerCase()} requests.</p>
      )}
    </>
  );
}
