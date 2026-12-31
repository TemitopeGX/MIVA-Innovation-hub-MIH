"use client";

import { useContent } from "./content";
import { demoStudentEmail, type Member, type Notice, type Task, type Team, type TeamRequest } from "./data";
import { useProfile } from "./profile";
import { useSaved } from "./use-saved";

export type Decider = "Admin" | "Team Lead";

const today = () => new Date().toISOString().slice(0, 10);

// Newest first. In a real system the backend would send these, and the emails.
function notify(notices: Notice[], ...items: [to: string, text: string][]): Notice[] {
  const now = Date.now();
  return [...items.map(([to, text], i) => ({ id: now + i, to, text, date: today() })), ...notices];
}

export function useTeams() {
  const { content, patch } = useContent();
  const { teams, teamRequests, members, notices } = content;
  const teamName = (id: number) => teams.find((t) => t.id === id)?.name ?? "Removed team";

  function apply(request: Omit<TeamRequest, "id" | "date" | "status">) {
    const text = `${request.name} asked to join ${teamName(request.teamId)}.`;
    patch({
      teamRequests: [...teamRequests, { ...request, id: Date.now(), date: today(), status: "Pending" }],
      notices: notify(notices, ["admin", text], [`team:${request.teamId}`, text]),
    });
  }

  function decide(id: number, status: "Approved" | "Declined", by: Decider) {
    const request = teamRequests.find((r) => r.id === id);
    if (!request || request.status !== "Pending") return;
    const { name, email, teamId, area } = request;
    const team = teamName(teamId);
    const known = members.find((m) => m.email === email);
    // One team per student: joining replaces whatever team was there.
    const joined: Member = { id: known?.id ?? Date.now(), role: "Member", status: "Active", ...known, name, email, teamId, area };
    const verb = status === "Approved" ? "approved" : "declined";
    patch({
      teamRequests: teamRequests.map((r) => (r.id === id ? { ...r, status, decidedBy: by } : r)),
      ...(status === "Approved" && { members: known ? members.map((m) => (m.id === known.id ? joined : m)) : [...members, joined] }),
      // Whoever did not decide is told what happened, and so is the student.
      notices: notify(
        notices,
        [`member:${email}`, status === "Approved" ? `You're now in ${team}.` : `Your request to join ${team} was not approved.`],
        by === "Admin" ? [`team:${teamId}`, `Admin ${verb} ${name} for your team.`] : ["admin", `The ${team} lead ${verb} ${name}.`],
      ),
    });
  }

  const withdraw = (id: number) => patch({ teamRequests: teamRequests.filter((r) => r.id !== id) });

  // Takes someone out of their team, whether they leave or the lead removes them.
  function leave(email: string, by: "Member" | Decider) {
    const member = members.find((m) => m.email === email);
    if (!member?.teamId) return;
    const { teamId, name } = member;
    patch({
      members: members.map((m) => (m.email === email ? { ...m, teamId: undefined, area: undefined } : m)),
      notices: notify(
        notices,
        by === "Member" ? [`team:${teamId}`, `${name} left the team.`] : [`member:${email}`, `You were removed from ${teamName(teamId)}.`],
      ),
    });
  }

  // A member moving their own task along. The lead hears about finished ones.
  function setTaskStatus(id: number, status: Task["status"]) {
    const task = content.tasks.find((t) => t.id === id);
    if (!task) return;
    const who = members.find((m) => m.email === task.assignee)?.name ?? "A member";
    patch({
      tasks: content.tasks.map((t) => (t.id === id ? { ...t, status } : t)),
      ...(status === "Done" && { notices: notify(notices, [`team:${task.teamId}`, `${who} finished "${task.title}".`]) }),
    });
  }

  function saveTeam(team: Team) {
    patch({ teams: teams.some((t) => t.id === team.id) ? teams.map((t) => (t.id === team.id ? team : t)) : [...teams, team] });
  }

  function removeTeam(id: number) {
    patch({
      teams: teams.filter((t) => t.id !== id),
      teamRequests: teamRequests.filter((r) => r.teamId !== id),
      members: members.map((m) => (m.teamId === id ? { ...m, teamId: undefined, area: undefined } : m)),
      announcements: content.announcements.filter((a) => a.teamId !== id),
      tasks: content.tasks.filter((t) => t.teamId !== id),
      meetings: content.meetings.filter((m) => m.teamId !== id),
      resources: content.resources.filter((r) => r.teamId !== id),
    });
  }

  function clearStudent() {
    patch({
      teamRequests: teamRequests.filter((r) => r.email !== demoStudentEmail),
      members: members.filter((m) => m.email !== demoStudentEmail),
      tasks: content.tasks.filter((t) => t.assignee !== demoStudentEmail),
      notices: notices.filter((n) => n.to !== `member:${demoStudentEmail}`),
    });
  }

  return { teams, teamRequests, members, notices, teamName, apply, decide, withdraw, leave, saveTeam, removeTeam, clearStudent, setTaskStatus };
}

// Where the signed-in demo student stands.
export function useMyTeam() {
  const { teams, teamRequests, members } = useTeams();
  const [profile] = useProfile();
  const member = members.find((m) => m.email === demoStudentEmail);
  const team = teams.find((t) => t.id === member?.teamId);
  const request = teamRequests.filter((r) => r.email === demoStudentEmail).at(-1);
  return { name: profile.name, team, member, request };
}

// The team whose lead is being previewed. A real sign-in would decide this.
export function useLeadTeam() {
  const { teams } = useTeams();
  const [id, setId] = useSaved("lead-team", 1);
  return [teams.find((t) => t.id === id) ?? teams[0], setId] as const;
}
