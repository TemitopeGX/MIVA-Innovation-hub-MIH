import { formatDate, type Member } from "@/lib/data";
import type { Field, Values } from "./fields";
import { progressOf } from "./ui";

export type CollectionConfig = {
  tagLabel?: string; // table heading for the tag
  title: string;
  text: string;
  noun: string;
  name: string; // the field used as the item's title
  sortable: boolean;
  tag: (item: Values) => string; // shown as a pill and used for the filter tabs
  tags: string[];
  columns: [label: string, value: (item: Values) => string][];
  blank: Values;
  fields: Field[];
};

export const collections: Record<"events" | "projects" | "sessions" | "members" | "announcements", CollectionConfig> = {
  events: {
    title: "Events",
    text: "Shown on the home page, events page, calendar and member dashboard. Listed by date.",
    noun: "event",
    name: "title",
    sortable: false,
    tag: (e) => String(e.type),
    tags: ["Event", "Workshop", "Meetup"],
    columns: [["Date", (e) => formatDate(String(e.date))], ["Venue", (e) => String(e.venue || "To be announced")]],
    blank: { visibility: "Published", title: "", date: "", type: "Event", description: "", about: "", time: "", venue: "", host: "", agenda: [], bring: "", image: "" },
    fields: [
      { key: "title", label: "Title", required: true, wide: true },
      { key: "date", label: "Date", type: "date", required: true },
      { key: "type", label: "Type", type: "select", options: ["Event", "Workshop", "Meetup"] },
      { key: "time", label: "Time" },
      { key: "venue", label: "Venue" },
      { key: "host", label: "Host", wide: true },
      { key: "description", label: "Short description", type: "textarea", required: true },
      { key: "about", label: "Full details", type: "textarea" },
      { key: "agenda", label: "Agenda", type: "lines" },
      { key: "bring", label: "What to bring", wide: true },
      { key: "visibility", label: "Visibility", type: "select", options: ["Published", "Draft"], hint: "Drafts are hidden from visitors and members." },
      { key: "image", label: "Image", type: "image" },
    ],
  },
  projects: {
    title: "Projects",
    text: "Shown on the home page, projects page and member dashboard.",
    noun: "project",
    name: "name",
    sortable: true,
    tag: (p) => String(p.status),
    tags: ["In Progress", "Planned", "Completed"],
    columns: [["Team", (p) => String(p.team || "Not set")], ["Progress", (p) => `${progressOf((p.milestones as { done: boolean }[]) ?? [])}%`]],
    blank: { visibility: "Published", name: "", status: "Planned", team: "", description: "", about: "", image: "", stack: [], roles: [], milestones: [] },
    fields: [
      { key: "name", label: "Name", required: true, wide: true },
      { key: "status", label: "Status", type: "select", options: ["Planned", "In Progress", "Completed"] },
      { key: "team", label: "Team" },
      { key: "description", label: "Short description", type: "textarea", required: true },
      { key: "about", label: "Full details", type: "textarea" },
      { key: "milestones", label: "Milestones", type: "list", noun: "milestone", fields: [{ key: "label", label: "Milestone", wide: true }, { key: "done", label: "Done", type: "checkbox" }] },
      { key: "stack", label: "Built with", type: "lines" },
      { key: "roles", label: "Roles on the team", type: "lines" },
      { key: "visibility", label: "Visibility", type: "select", options: ["Published", "Draft"], hint: "Drafts are hidden from visitors and members." },
      { key: "image", label: "Image", type: "image" },
    ],
  },
  sessions: {
    title: "Sessions",
    text: "Recorded workshops and meetings. Add a video link to show a Watch button.",
    noun: "session",
    name: "title",
    sortable: true,
    tag: (s) => (s.videoUrl ? "Has video" : "No video"),
    tags: ["Has video", "No video"],
    columns: [["Date", (s) => formatDate(String(s.date))], ["Description", (s) => String(s.description)]],
    blank: { visibility: "Published", title: "", date: "", description: "", videoUrl: "", image: "" },
    fields: [
      { key: "title", label: "Title", required: true, wide: true },
      { key: "date", label: "Date", type: "date" },
      { key: "videoUrl", label: "Video link", type: "url", hint: "A YouTube, Drive or other web address." },
      { key: "description", label: "Description", type: "textarea" },
      { key: "visibility", label: "Visibility", type: "select", options: ["Published", "Draft"], hint: "Drafts are hidden from visitors and members." },
      { key: "image", label: "Thumbnail", type: "image" },
    ],
  },
  announcements: {
    title: "Announcements",
    text: "Published ones appear in members' notification bell. Email sending needs a backend.",
    noun: "announcement",
    name: "title",
    sortable: false,
    tag: (a) => (a.visibility === "Draft" ? "Draft" : "Published"),
    tags: ["Published", "Draft"],
    columns: [["Date", (a) => formatDate(String(a.date))], ["Audience", (a) => (a.teamId ? "One team" : String(a.audience))]],
    blank: { title: "", message: "", date: "", audience: "Everyone", visibility: "Draft" },
    fields: [
      { key: "title", label: "Title", required: true, wide: true },
      { key: "message", label: "Message", type: "textarea", required: true },
      { key: "date", label: "Date", type: "date", required: true },
      { key: "audience", label: "Audience", type: "select", options: ["Everyone", "Members", "Admins"] },
      { key: "visibility", label: "Visibility", type: "select", options: ["Draft", "Published"] },
    ],
  },
  members: {
    title: "Members",
    text: "A sample list until there are real accounts.",
    noun: "member",
    name: "name",
    sortable: false,
    tag: (m) => String(m.status),
    tags: ["Active", "Deactivated"],
    columns: [["Email", (m) => String(m.email)], ["Role", (m) => String(m.role)]],
    blank: { name: "", email: "", role: "Member", status: "Active" },
    fields: [
      { key: "name", label: "Full name", required: true, wide: true },
      { key: "email", label: "Email", type: "email", required: true, wide: true },
      { key: "role", label: "Role", type: "select", options: ["Member", "Admin"] },
      { key: "status", label: "Status", type: "select", options: ["Active", "Deactivated"] },
    ],
  },
};

// The Team Lead's own lists. Same table and side-panel form as the admin's.
export function teamCollections(members: Member[]) {
  const nameOf = (email: unknown) => members.find((m) => m.email === email)?.name ?? "Unassigned";
  const people = [{ value: "", label: "Unassigned" }, ...members.map((m) => ({ value: m.email, label: m.name }))];
  return {
    tasks: {
      title: "Tasks",
      text: "Hand out work to your members. They update the status from their dashboard.",
      noun: "task",
      name: "title",
      sortable: false,
      tag: (t) => String(t.status),
      tags: ["To do", "In progress", "Done"],
      columns: [["Assigned to", (t) => nameOf(t.assignee)], ["Due", (t) => formatDate(String(t.due))]],
      blank: { title: "", details: "", assignee: "", due: "", status: "To do" },
      fields: [
        { key: "title", label: "Task", required: true, wide: true },
        { key: "assignee", label: "Assign to", type: "select", options: people },
        { key: "due", label: "Due date", type: "date" },
        { key: "status", label: "Status", type: "select", options: ["To do", "In progress", "Done"] },
        { key: "details", label: "What needs doing", type: "textarea" },
      ],
    },
    meetings: {
      title: "Meetings",
      text: "Schedule your team's sessions. Members see them on their team page.",
      noun: "meeting",
      name: "title",
      sortable: false,
      tagLabel: "Type",
      tag: (m) => String(m.mode),
      tags: ["Online", "In person"],
      columns: [["Date", (m) => formatDate(String(m.date))], ["Time", (m) => String(m.time || "To be announced")]],
      blank: { title: "", date: "", time: "", mode: "Online", place: "", agenda: "" },
      fields: [
        { key: "title", label: "Title", required: true, wide: true },
        { key: "date", label: "Date", type: "date", required: true },
        { key: "time", label: "Time" },
        { key: "mode", label: "Type", type: "select", options: ["Online", "In person"] },
        { key: "place", label: "Link or venue" },
        { key: "agenda", label: "Agenda", type: "textarea" },
      ],
    },
    resources: {
      title: "Resources",
      text: "Share guides, links and recordings with your team.",
      noun: "resource",
      name: "title",
      sortable: false,
      tagLabel: "Type",
      tag: (r) => String(r.kind),
      tags: ["Link", "Guide", "Video"],
      columns: [["Address", (r) => String(r.url)]],
      blank: { title: "", kind: "Link", url: "", description: "" },
      fields: [
        { key: "title", label: "Title", required: true, wide: true },
        { key: "kind", label: "Type", type: "select", options: ["Link", "Guide", "Video"] },
        { key: "url", label: "Web address", type: "url", required: true },
        { key: "description", label: "Description", type: "textarea" },
      ],
    },
    announcements: {
      ...collections.announcements,
      text: "Only your members see these.",
      columns: [["Date", (a) => formatDate(String(a.date))]],
      blank: { title: "", message: "", date: "", audience: "Members", visibility: "Published" },
      fields: collections.announcements.fields.filter((f) => f.key !== "audience"),
    },
  } satisfies Record<string, CollectionConfig>;
}
