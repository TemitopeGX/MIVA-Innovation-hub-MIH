"use client";

import { type FormEvent, useState } from "react";
import { useContent, useLive } from "@/lib/content";
import { demoStudentEmail, formatDate, type Team } from "@/lib/data";
import { useMyTeam, useTeams } from "@/lib/teams";
import { panel } from "./dashboard-ui";
import { btn, Field } from "./ui";

const input = "mt-2 w-full rounded-xl border border-navy/15 bg-white px-4 font-normal focus:border-navy";

function JoinForm({ team, name, onClose }: { team: Team; name: string; onClose: () => void }) {
  const { apply } = useTeams();
  const [error, setError] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    try {
      apply({
        teamId: team.id,
        name,
        email: demoStudentEmail,
        area: value("area"),
        experience: value("experience"),
        answers: team.questions.map((question, i) => ({ question, answer: value(`q${i}`) })),
        link: value("link"),
      });
    } catch {
      setError("Could not send: this browser's storage is full.");
    }
  }

  return (
    <form onSubmit={submit} className={`${panel} max-w-2xl space-y-5 md:p-8`}>
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Join {team.name}</h2>
        <p className="mt-1 text-slate">A few questions so the team can get to know you. It is not a test: there is no pass or fail, and beginners are welcome.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Area you are interested in
          <select name="area" className={`${input} h-12`}>
            {[...team.areas, "Not sure yet"].map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold">
          Where you are now
          <select name="experience" className={`${input} h-12`}>
            {["New to this", "I have tried it", "I have built something"].map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
      </div>
      {team.questions.map((question, i) => (
        <label key={question} className="block text-sm font-semibold">
          {question}
          <textarea name={`q${i}`} rows={3} required maxLength={500} className={`${input} py-3`} />
        </label>
      ))}
      <Field label="Link to something you made (optional)" name="link" type="url" placeholder="https://..." />
      <div className="flex flex-wrap gap-3">
        <button className={btn.red}>Send request</button>
        <button type="button" className={btn.outline} onClick={onClose}>Back</button>
      </div>
      <p role="alert" className="text-sm text-red-dark">{error}</p>
    </form>
  );
}

export default function MyTeam() {
  const { teams, teamName, withdraw, leave, setTaskStatus } = useTeams();
  const { tasks, meetings, resources } = useContent().content;
  const { name, team, member, request } = useMyTeam();
  const { announcements } = useLive();
  const [picked, setPicked] = useState<number | null>(null);

  if (team) {
    const posts = announcements.filter((a) => a.teamId === team.id).reverse();
    const mine = tasks.filter((t) => t.teamId === team.id && t.assignee === demoStudentEmail);
    const planned = meetings.filter((m) => m.teamId === team.id).sort((a, b) => a.date.localeCompare(b.date));
    const shared = resources.filter((r) => r.teamId === team.id);
    return (
      <div className="space-y-6">
        <section className={`${panel} md:p-8`}>
          <p className="text-sm font-semibold text-red-dark">Your team{member?.area ? ` · ${member.area}` : ""}</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">{team.name}</h2>
          <p className="mt-2 text-slate">{team.description}</p>
          <p className="mt-4 text-sm font-semibold">Team Lead: {team.leadName || "To be appointed"}</p>
          <button type="button" className="mt-6 text-sm font-semibold text-red-dark" onClick={() => confirm(`Leave ${team.name}?`) && leave(demoStudentEmail, "Member")}>Leave team</button>
        </section>
        <section className={`${panel} md:p-8`}>
          <h2 className="text-xl font-bold">My tasks</h2>
          <ul className="mt-2 divide-y divide-line">
            {mine.map((t) => (
              <li key={t.id} className="flex flex-wrap items-center gap-3 py-4">
                <div className="min-w-56 flex-1">
                  <p className="font-semibold">{t.title}</p>
                  <p className="text-sm text-slate">{t.details}</p>
                  <p className="mt-1 text-xs text-slate">Due: {formatDate(t.due)}</p>
                </div>
                <select aria-label={`Status of ${t.title}`} value={t.status} onChange={(e) => setTaskStatus(t.id, e.target.value as typeof t.status)} className="h-10 rounded-lg border border-navy/15 bg-white px-3 text-sm font-semibold">
                  {["To do", "In progress", "Done"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </li>
            ))}
            {!mine.length && <li className="py-6 text-slate">No tasks yet.</li>}
          </ul>
        </section>
        <div className="grid gap-6 xl:grid-cols-2">
          <section className={`${panel} md:p-8`}>
            <h2 className="text-xl font-bold">Meetings</h2>
            <ul className="mt-2 divide-y divide-line">
              {planned.map((m) => (
                <li key={m.id} className="py-4">
                  <p className="font-semibold">{m.title}</p>
                  <p className="text-sm text-slate">{formatDate(m.date)} · {m.time} · {m.mode}</p>
                  <p className="text-sm break-words text-slate">{m.place}</p>
                </li>
              ))}
              {!planned.length && <li className="py-6 text-slate">Nothing scheduled.</li>}
            </ul>
          </section>
          <section className={`${panel} md:p-8`}>
            <h2 className="text-xl font-bold">Resources</h2>
            <ul className="mt-2 divide-y divide-line">
              {shared.map((r) => (
                <li key={r.id} className="py-4">
                  {/* Only web addresses become links. */}
                  {/^https?:\/\//i.test(r.url) ? <a href={r.url} target="_blank" rel="noreferrer" className="font-semibold text-red-dark underline">{r.title}</a> : <p className="font-semibold">{r.title}</p>}
                  <p className="text-sm text-slate">{r.kind} · {r.description}</p>
                </li>
              ))}
              {!shared.length && <li className="py-6 text-slate">Nothing shared yet.</li>}
            </ul>
          </section>
        </div>
        <section className={`${panel} md:p-8`}>
          <h2 className="text-xl font-bold">Team announcements</h2>
          <ul className="mt-2 divide-y divide-line">
            {posts.map((a) => (
              <li key={a.id} className="py-4">
                <p className="font-semibold">{a.title}</p>
                <p className="whitespace-pre-line text-slate">{a.message}</p>
                <p className="mt-1 text-xs text-slate">{formatDate(a.date)}</p>
              </li>
            ))}
            {!posts.length && <li className="py-6 text-slate">Nothing from your Team Lead yet.</li>}
          </ul>
        </section>
      </div>
    );
  }

  if (request?.status === "Pending") {
    return (
      <section className={`${panel} max-w-2xl md:p-8`}>
        <p className="text-sm font-semibold text-red-dark">Request sent · {formatDate(request.date)}</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight">Waiting to join {teamName(request.teamId)}</h2>
        <p className="mt-2 text-slate">The Team Lead or a Hub admin will review it. You will get a notification here.</p>
        <button type="button" className={`${btn.outline} mt-6`} onClick={() => withdraw(request.id)}>Withdraw request</button>
      </section>
    );
  }

  const chosen = teams.find((t) => t.id === picked);
  if (chosen) return <JoinForm team={chosen} name={name} onClose={() => setPicked(null)} />;

  return (
    <>
      {request?.status === "Declined" && (
        <p className={`${panel} mb-5 text-sm`}>Your request to join <strong>{teamName(request.teamId)}</strong> was not approved. You can apply again, or choose another team.</p>
      )}
      <ul className="grid gap-5 lg:grid-cols-2">
        {teams.map((t) => (
          <li key={t.id} className={`${panel} flex flex-col`}>
            <h2 className="text-xl font-bold">{t.name}</h2>
            <p className="mt-1 text-slate">{t.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {t.areas.map((a) => <li key={a} className="rounded-full border border-navy/15 px-3 py-1.5 text-xs font-semibold">{a}</li>)}
            </ul>
            <button type="button" className={`${btn.navy} mt-6 self-start`} onClick={() => setPicked(t.id)}>Join this team</button>
          </li>
        ))}
      </ul>
    </>
  );
}
