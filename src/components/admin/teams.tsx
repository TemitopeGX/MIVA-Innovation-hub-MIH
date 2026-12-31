"use client";

import Link from "next/link";
import { useState } from "react";
import { useContent } from "@/lib/content";
import { formatDate, type Team } from "@/lib/data";
import { useLeadTeam, useTeams } from "@/lib/teams";
import TeamMembers from "../team-members";
import TeamRequests from "../team-requests";
import { teamFields } from "../team/views";
import { btn } from "../ui";
import Drawer, { SidePanel } from "./drawer";
import type { Field } from "./fields";
import { card, CardHead, Icon, iconButton, PageHead, Pill } from "./ui";

const leadFields: Field[] = [
  { key: "leadName", label: "Team Lead's name", required: true, wide: true },
  { key: "leadEmail", label: "Their email", type: "email", required: true, wide: true },
];

function Lead({ team }: { team: Team }) {
  const { saveTeam } = useTeams();
  const [, preview] = useLeadTeam();
  const [editing, setEditing] = useState(false);

  return (
    <div className="rounded-xl bg-mist p-4 text-sm">
      {team.leadName ? (
        <>
          <p className="flex flex-wrap items-center gap-2 font-semibold">{team.leadName} <Pill>{team.leadStatus}</Pill></p>
          <p className="truncate text-slate">{team.leadEmail}</p>
        </>
      ) : (
        <p className="font-semibold">No Team Lead yet</p>
      )}
      <div className="mt-3 flex flex-wrap gap-4 font-semibold text-red-dark">
        <button type="button" onClick={() => setEditing(true)}>{team.leadName ? "Change lead" : "Appoint lead"}</button>
        {team.leadStatus === "Invited" && <Link href="/team-invite" onClick={() => preview(team.id)}>Preview their invite →</Link>}
        {team.leadStatus === "Active" && <Link href="/team" onClick={() => preview(team.id)}>Preview their dashboard →</Link>}
      </div>
      {editing && (
        <Drawer
          title={`Team Lead for ${team.name}`}
          fields={leadFields}
          item={{ id: team.id, leadName: team.leadName, leadEmail: team.leadEmail }}
          saveLabel="Appoint and invite"
          note="They would get an email to set their own password. No email is sent in this demo."
          onSave={(lead) => {
            try {
              saveTeam({ ...team, leadName: String(lead.leadName), leadEmail: String(lead.leadEmail), leadStatus: "Invited" });
              setEditing(false);
              return true;
            } catch {
              return false;
            }
          }}
          onClose={() => setEditing(false)}
        />
      )}
    </div>
  );
}

// What the admin sees on opening a team: its people and what they have been up to.
function TeamPanel({ team, onClose }: { team: Team; onClose: () => void }) {
  const { notices } = useTeams();
  const { tasks, meetings, announcements } = useContent().content;
  const work = tasks.filter((t) => t.teamId === team.id);
  const activity = notices.filter((n) => n.to === `team:${team.id}`).slice(0, 6);
  const numbers = [
    ["Tasks done", `${work.filter((t) => t.status === "Done").length} of ${work.length}`],
    ["Meetings", meetings.filter((m) => m.teamId === team.id).length],
    ["Announcements", announcements.filter((a) => a.teamId === team.id).length],
  ];

  return (
    <SidePanel title={team.name} onClose={onClose}>
      <p className="text-slate">{team.description}</p>
      <p className="mt-2 text-sm font-semibold">Team Lead: {team.leadName || "Not appointed"}</p>
      <dl className="my-5 grid grid-cols-3 gap-3">
        {numbers.map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-mist p-4">
            <dt className="text-xs font-semibold text-slate">{label}</dt>
            <dd className="mt-1 text-xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <TeamMembers teamId={team.id} />
      <section className={`${card} mt-5`}>
        <CardHead title="Recent activity" />
        <ul className="divide-y divide-line">
          {activity.map((n) => (
            <li key={n.id} className="px-5 py-3 text-sm">
              {n.text}
              <span className="block text-xs text-slate">{formatDate(n.date)}</span>
            </li>
          ))}
          {!activity.length && <li className="px-5 py-6 text-sm text-slate">Nothing yet.</li>}
        </ul>
      </section>
    </SidePanel>
  );
}

export function Teams() {
  const { teams, members, teamRequests, saveTeam, removeTeam } = useTeams();
  const [editing, setEditing] = useState<Team | null>(null);
  const [viewing, setViewing] = useState<number | null>(null);
  const viewed = teams.find((t) => t.id === viewing);

  return (
    <>
      <PageHead title="Teams" text="Open a team to see its members and activity.">
        <button type="button" className={btn.red} onClick={() => setEditing({ id: Date.now(), name: "", description: "", tools: "", areas: [], questions: ["Why do you want to join this team?", "What would you like to learn or build?"], leadName: "", leadEmail: "", leadStatus: "None" })}>
          <Icon name="plus" className="size-4" /> New team
        </button>
      </PageHead>

      <ul className="grid items-start gap-5 lg:grid-cols-2">
        {teams.map((team) => (
          <li key={team.id} className={`${card} space-y-4 p-5`}>
            <button type="button" aria-haspopup="dialog" onClick={() => setViewing(team.id)} className="group block w-full text-left">
              <span className="block text-xl font-bold group-hover:text-red">{team.name}</span>
              <span className="block text-sm text-slate">{team.description}</span>
              <span className="mt-2 block text-sm font-semibold">
                {members.filter((m) => m.teamId === team.id).length} members · {teamRequests.filter((r) => r.teamId === team.id && r.status === "Pending").length} waiting
              </span>
              <span className="mt-2 block text-sm font-semibold text-red-dark">View members and activity →</span>
            </button>
            <Lead team={team} />
            <div className="flex justify-end gap-1.5">
              <button type="button" className={iconButton} onClick={() => setEditing(team)} aria-label={`Edit ${team.name}`} title="Edit"><Icon name="edit" className="size-4" /></button>
              <button type="button" className={`${iconButton} hover:!border-red hover:!text-red`} onClick={() => confirm(`Delete ${team.name}? Its members will have no team, and its requests, tasks and posts are removed.`) && removeTeam(team.id)} aria-label={`Delete ${team.name}`} title="Delete"><Icon name="trash" className="size-4" /></button>
            </div>
          </li>
        ))}
      </ul>
      {!teams.length && <p className={`${card} py-16 text-center text-slate`}>No teams yet.</p>}

      {viewed && <TeamPanel key={viewed.id} team={viewed} onClose={() => setViewing(null)} />}
      {editing && (
        <Drawer
          key={editing.id}
          title={teams.some((t) => t.id === editing.id) ? "Edit team" : "New team"}
          fields={teamFields}
          item={editing}
          onSave={(team) => {
            try {
              saveTeam(team);
              setEditing(null);
              return true;
            } catch {
              return false;
            }
          }}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}

export function AdminTeamRequests() {
  return (
    <>
      <PageHead title="Team requests" text="Students asking to join a team. Team Leads usually review these; you can too." />
      <TeamRequests by="Admin" />
    </>
  );
}
