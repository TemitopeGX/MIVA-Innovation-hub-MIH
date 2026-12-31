import { images } from "./images";

// Demo content, partly from the draft. Replace with real data or an API.
export type HubEvent = { id: number; title: string; date: string; type: "Event" | "Workshop" | "Meetup"; description: string };

export const events: HubEvent[] = [
  { id: 1, title: "Project Kickoff Meeting", date: "2027-01-11", type: "Event", description: "Meet the team, pick a project and plan the first sprint." },
  { id: 2, title: "Sample workshop", date: "2027-01-13", type: "Workshop", description: "Sample entry: replace with a real workshop." },
  { id: 3, title: "Sample meetup", date: "2027-01-15", type: "Meetup", description: "Sample entry: replace with a real meetup." },
  { id: 4, title: "Sample design clinic", date: "2027-02-03", type: "Workshop", description: "Sample entry: replace with a real workshop." },
  { id: 5, title: "Sample demo day", date: "2027-02-26", type: "Event", description: "Sample entry: replace with a real demo day." },
  { id: 6, title: "Sample hack night", date: "2027-03-12", type: "Meetup", description: "Sample entry: replace with a real meetup." },
];

export const projects = [
  { image: images.desk, name: "Miva Innovation Hub Website", status: "In Progress", team: "Web team", description: "The Hub's own website: events, projects, sessions and a calendar." },
  { image: images.writing, name: "Sample planned project", status: "Planned", team: "Team to be named", description: "Sample entry: replace with a real project." },
  { image: images.focus, name: "Sample completed project", status: "Completed", team: "Team to be named", description: "Sample entry: replace with a real project." },
];

export const sessions = [1, 2, 3, 4, 5, 6].map((n) => ({
  title: `Sample session ${n}`,
  date: "Date to be added",
  image: [images.classroom, images.writing, images.focus, images.pair, images.desk, images.group][n - 1],
  description: "Recording details go here.",
}));

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}
