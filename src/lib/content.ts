"use client";

import { useMemo } from "react";
import * as defaults from "./data";
import { useSaved } from "./use-saved";

export type Content = {
  events: defaults.HubEvent[];
  projects: defaults.Project[];
  sessions: defaults.Session[];
  members: defaults.Member[];
  announcements: defaults.Announcement[];
  rsvps: defaults.Rsvp[];
  requests: defaults.JoinRequest[];
  teams: defaults.Team[];
  teamRequests: defaults.TeamRequest[];
  notices: defaults.Notice[];
  tasks: defaults.Task[];
  meetings: defaults.Meeting[];
  resources: defaults.Resource[];
  settings: typeof defaults.settings;
};

const base: Content = { events: defaults.events, projects: defaults.projects, sessions: defaults.sessions, members: defaults.members, announcements: defaults.announcements, rsvps: defaults.rsvps, requests: defaults.requests, teams: defaults.teams, teamRequests: defaults.teamRequests, notices: defaults.notices, tasks: defaults.tasks, meetings: defaults.meetings, resources: defaults.resources, settings: defaults.settings };

// Demo CMS: only the sections an admin has changed are stored, and only in this browser.
export function useContent() {
  const [changes, setChanges] = useSaved<Partial<Content>>("content", {});
  const content = useMemo<Content>(() => {
    const merged = { ...base, ...changes };
    return { ...merged, events: [...merged.events].sort((a, b) => a.date.localeCompare(b.date)) };
  }, [changes]);

  return {
    content,
    changes,
    save: <K extends keyof Content>(key: K, value: Content[K]) => setChanges({ ...changes, [key]: value }),
    // Several sections at once: calling save twice would drop the first change.
    patch: (next: Partial<Content>) => setChanges({ ...changes, ...next }),
    replace: setChanges,
  };
}

const published = (item: { visibility?: string }) => item.visibility !== "Draft";

// What visitors and members see: drafts left out.
export function useLive() {
  const { content } = useContent();
  return useMemo(
    () => ({ ...content, events: content.events.filter(published), projects: content.projects.filter(published), sessions: content.sessions.filter(published), announcements: content.announcements.filter(published) }),
    [content],
  );
}
