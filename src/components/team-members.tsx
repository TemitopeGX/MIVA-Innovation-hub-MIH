"use client";

import { useContent } from "@/lib/content";
import { formatDate } from "@/lib/data";
import { useTeams } from "@/lib/teams";
import { card, CardHead, Pill } from "./admin/ui";
import Avatar from "./avatar";

// A team's members and what each has been doing. The lead can also remove people.
export default function TeamMembers({ teamId, canRemove = false }: { teamId: number; canRemove?: boolean }) {
  const { members, teamRequests, leave } = useTeams();
  const { tasks } = useContent().content;
  const list = members.filter((m) => m.teamId === teamId);

  return (
    <section className={card}>
      <CardHead title={`Members (${list.length})`} text="Open a member to see their activity" />
      <ul className="divide-y divide-line">
        {list.map((m) => {
          const theirs = tasks.filter((t) => t.teamId === teamId && t.assignee === m.email);
          const joined = teamRequests.findLast((r) => r.teamId === teamId && r.email === m.email && r.status === "Approved");
          return (
            <li key={m.id}>
              <details>
                <summary className="flex cursor-pointer flex-wrap items-center gap-3 px-5 py-3 hover:bg-mist/50">
                  <Avatar name={m.name} photo="" className="size-10 text-xs" />
                  <span className="min-w-32 flex-1">
                    <span className="block text-sm font-semibold">{m.name}</span>
                    <span className="block text-xs text-slate">{m.area || "Area not set"}</span>
                  </span>
                  <span className="text-xs font-semibold text-steel">{theirs.filter((t) => t.status === "Done").length} of {theirs.length} tasks done</span>
                </summary>
                <div className="space-y-3 bg-mist/50 px-5 py-4 text-sm">
                  <p className="text-slate">{m.email}{joined ? ` · Joined ${formatDate(joined.date)}` : ""}</p>
                  <ul className="space-y-2">
                    {theirs.map((t) => (
                      <li key={t.id} className="flex items-center justify-between gap-3">
                        <span>{t.title}</span>
                        <Pill>{t.status}</Pill>
                      </li>
                    ))}
                    {!theirs.length && <li className="text-slate">No tasks yet.</li>}
                  </ul>
                  {joined?.answers.map(({ question, answer }) => (
                    <p key={question}><span className="block font-semibold">{question}</span><span className="text-slate">{answer}</span></p>
                  ))}
                  {canRemove && (
                    <button type="button" className="font-semibold text-red-dark" onClick={() => confirm(`Remove ${m.name} from the team?`) && leave(m.email, "Team Lead")}>Remove from team</button>
                  )}
                </div>
              </details>
            </li>
          );
        })}
        {!list.length && <li className="py-12 text-center text-slate">No members yet.</li>}
      </ul>
    </section>
  );
}
