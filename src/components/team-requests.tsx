"use client";

import { useState } from "react";
import { formatDate, type TeamRequest } from "@/lib/data";
import { type Decider, useTeams } from "@/lib/teams";
import { card, Pill } from "./admin/ui";
import { btn } from "./ui";

const tabs = ["Pending", "Approved", "Declined"] as const;

// Used by the main admin (every team) and by a Team Lead (their own).
export default function TeamRequests({ by, teamId }: { by: Decider; teamId?: number }) {
  const { teamRequests, teamName, decide } = useTeams();
  const [tab, setTab] = useState<TeamRequest["status"]>("Pending");
  const mine = teamRequests.filter((r) => teamId === undefined || r.teamId === teamId);
  const list = mine.filter((r) => r.status === tab);

  return (
    <>
      <div className={`${card} mb-5 flex w-fit flex-wrap gap-1 p-2`}>
        {tabs.map((t) => (
          <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className="rounded-lg px-4 py-2 text-sm font-semibold aria-pressed:bg-navy aria-pressed:text-white">
            {t} <span className="opacity-60">{mine.filter((r) => r.status === t).length}</span>
          </button>
        ))}
      </div>
      {list.length ? (
        <ul className="grid items-start gap-5 xl:grid-cols-2">
          {list.map((r) => (
            <li key={r.id} className={`${card} p-5`}>
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{r.name}</p>
                  <p className="truncate text-sm text-slate">{r.email} · {formatDate(r.date)}</p>
                </div>
                <Pill>{r.status}</Pill>
              </div>
              <p className="mt-4 text-sm font-semibold">{teamName(r.teamId)} · {r.area} · {r.experience}</p>
              <dl className="mt-3 space-y-3 rounded-xl bg-mist p-4 text-sm">
                {r.answers.map(({ question, answer }) => (
                  <div key={question}>
                    <dt className="font-semibold">{question}</dt>
                    <dd className="mt-0.5 whitespace-pre-line text-slate">{answer || "No answer"}</dd>
                  </div>
                ))}
                {/^https?:\/\//i.test(r.link) && (
                  <div>
                    <dt className="font-semibold">Something they made</dt>
                    <dd><a href={r.link} target="_blank" rel="noreferrer" className="break-all text-red-dark underline">{r.link}</a></dd>
                  </div>
                )}
              </dl>
              {r.status === "Pending" ? (
                <div className="mt-4 flex gap-3">
                  <button type="button" className={btn.navy} onClick={() => decide(r.id, "Approved", by)}>Approve</button>
                  <button type="button" className={btn.outline} onClick={() => decide(r.id, "Declined", by)}>Decline</button>
                </div>
              ) : (
                r.decidedBy && <p className="mt-4 text-sm text-slate">{r.status} by {r.decidedBy}</p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className={`${card} py-16 text-center text-slate`}>No {tab.toLowerCase()} requests.</p>
      )}
    </>
  );
}
