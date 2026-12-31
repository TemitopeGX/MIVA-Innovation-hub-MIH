"use client";

import { type FormEvent, useState } from "react";
import type { Team } from "@/lib/data";
import { useLeadTeam, useTeams } from "@/lib/teams";
import Collection from "../admin/collection";
import { type Field, Fields, FULL, tidy, type Values } from "../admin/fields";
import { card, CardHead, PageHead } from "../admin/ui";
import TeamMembers from "../team-members";
import TeamRequests from "../team-requests";
import { btn } from "../ui";

const root: [string, string] = ["Team", "/team"];

export function LeadRequests() {
  const [team] = useLeadTeam();
  if (!team) return null;
  return (
    <>
      <PageHead title="Join requests" text="Students asking to join your team." root={root} />
      <TeamRequests by="Team Lead" teamId={team.id} />
    </>
  );
}

export function LeadMembers() {
  const [team] = useLeadTeam();
  if (!team) return null;
  return (
    <>
      <PageHead title="Members" text="The people on your team." root={root} />
      <TeamMembers teamId={team.id} canRemove />
    </>
  );
}

export function LeadList({ kind }: { kind: "tasks" | "meetings" | "resources" | "announcements" }) {
  const [team] = useLeadTeam();
  // Keyed so filters and open forms reset when the previewed team changes.
  return team ? <Collection key={`${kind}-${team.id}`} kind={kind} teamId={team.id} /> : null;
}

export const teamFields: Field[] = [
  { key: "name", label: "Team name", required: true, wide: true },
  { key: "description", label: "What the team does", type: "textarea", required: true },
  { key: "tools", label: "Tools", wide: true },
  { key: "areas", label: "Areas inside the team", type: "lines" },
  { key: "questions", label: "Get-to-know-you questions", type: "lines", hint: "One per line. Students answer these when they ask to join. No scores." },
];

// A settings page, so it is laid out like the admin's (admin/settings-editor.tsx).
function DetailsForm({ team }: { team: Team }) {
  const { saveTeam } = useTeams();
  const [draft, setDraft] = useState<Values>(team);
  const [status, setStatus] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    try {
      saveTeam(tidy(draft) as Team);
      setStatus("✓ Saved in this browser");
    } catch {
      setStatus(FULL);
    }
  }

  return (
    <form onSubmit={submit} className={`${card} max-w-3xl`}>
      <CardHead title="Team profile" text="What students see before they join" />
      <div className="p-5">
        <Fields fields={teamFields} value={draft} onChange={setDraft} />
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button className={btn.navy}>Save settings</button>
          <p role="status" className="text-sm font-semibold">{status}</p>
        </div>
      </div>
    </form>
  );
}

export function LeadDetails() {
  const [team] = useLeadTeam();
  if (!team) return null;
  return (
    <>
      <PageHead title="Team details" text="Your team's profile and join questions." root={root} />
      <DetailsForm key={team.id} team={team} />
    </>
  );
}
