import { images } from "./images";

// Demo content, partly from the draft. Replace with real data or an API.
export type HubEvent = { id: number; title: string; date: string; type: "Event" | "Workshop" | "Meetup"; description: string };

// Demo details for the event window: replace with real ones.
const formats = {
  Event: {
    time: "5:00 PM to 7:00 PM (WAT)",
    venue: "Online, link shared after RSVP",
    host: "Innovation Hub leads",
    about: "A whole-team gathering to share where things stand and decide what comes next. New and existing members are welcome.",
    agenda: ["Welcome and introductions", "Updates from project teams", "Choosing teams and next steps", "Questions"],
    bring: "An idea or a problem you would like to work on.",
    image: images.group,
  },
  Workshop: {
    time: "6:00 PM to 7:30 PM (WAT)",
    venue: "Online, link shared after RSVP",
    host: "A member or guest facilitator",
    about: "A hands-on session where you follow along and leave with something working. No prior experience is needed.",
    agenda: ["Short introduction to the topic", "Guided build", "Practice in small groups", "Questions and next steps"],
    bring: "A laptop and a stable internet connection.",
    image: images.classroom,
  },
  Meetup: {
    time: "4:00 PM to 6:00 PM (WAT)",
    venue: "To be announced",
    host: "Innovation Hub community team",
    about: "An informal meetup to work alongside other members, ask for help and get to know the people building at the Hub.",
    agenda: ["Check-in", "Open build time", "Show what you are working on"],
    bring: "Whatever you are currently building.",
    image: images.pair,
  },
};

export const eventDetails = (event: HubEvent) => formats[event.type];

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
