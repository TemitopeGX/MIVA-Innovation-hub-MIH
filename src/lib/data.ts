import { images } from "./images";

// The content the site ships with. Edits made in /admin override it (see content.ts).
export type EventType = "Event" | "Workshop" | "Meetup";
export type HubEvent = { visibility?: "Published" | "Draft"; id: number; title: string; date: string; type: EventType; description: string; about: string; time: string; venue: string; host: string; agenda: string[]; bring: string; image: string };
export type Project = { visibility?: "Published" | "Draft"; id: number; name: string; status: "In Progress" | "Planned" | "Completed"; team: string; description: string; about: string; image: string; stack: string[]; roles: string[]; milestones: { label: string; done: boolean }[] };
export type Session = { visibility?: "Published" | "Draft"; id: number; title: string; date: string; description: string; videoUrl: string; image: string };
export type Member = { id: number; name: string; email: string; role: "Admin" | "Member"; status: "Active" | "Deactivated"; teamId?: number; area?: string };
export type Team = { id: number; name: string; description: string; tools: string; areas: string[]; questions: string[]; leadName: string; leadEmail: string; leadStatus: "None" | "Invited" | "Active" };
export type TeamRequest = { id: number; teamId: number; name: string; email: string; area: string; experience: string; answers: { question: string; answer: string }[]; link: string; date: string; status: "Pending" | "Approved" | "Declined"; decidedBy?: "Admin" | "Team Lead" };
// `to` is "admin", "team:<id>" (its lead) or "member:<email>".
export type Notice = { id: number; to: string; text: string; date: string };

// What a Team Lead hands out and shares. `assignee` is a member's email.
export type Task = { id: number; teamId: number; title: string; details: string; assignee: string; due: string; status: "To do" | "In progress" | "Done" };
export type Meeting = { id: number; teamId: number; title: string; date: string; time: string; mode: "Online" | "In person"; place: string; agenda: string };
export type Resource = { id: number; teamId: number; title: string; kind: "Link" | "Guide" | "Video"; url: string; description: string };

// The account the member dashboard previews.
export const demoStudentEmail = "member@example.com";

// Demo details by event type: each event can be edited separately in /admin.
const formats = {
  Event: {
    time: "5:00 PM to 7:00 PM (WAT)",
    venue: "Online, link shared after RSVP",
    host: "Innovation Hub leads",
    about: "A whole-team gathering to share where things stand and decide what comes next. New and existing members are welcome.",
    agenda: ["Welcome and introductions", "Updates from project teams", "Choosing teams and next steps", "Questions"],
    bring: "An idea or a problem you would like to work on.",
    image: images.group(1600),
  },
  Workshop: {
    time: "6:00 PM to 7:30 PM (WAT)",
    venue: "Online, link shared after RSVP",
    host: "A member or guest facilitator",
    about: "A hands-on session where you follow along and leave with something working. No prior experience is needed.",
    agenda: ["Short introduction to the topic", "Guided build", "Practice in small groups", "Questions and next steps"],
    bring: "A laptop and a stable internet connection.",
    image: images.classroom(1600),
  },
  Meetup: {
    time: "4:00 PM to 6:00 PM (WAT)",
    venue: "To be announced",
    host: "Innovation Hub community team",
    about: "An informal meetup to work alongside other members, ask for help and get to know the people building at the Hub.",
    agenda: ["Check-in", "Open build time", "Show what you are working on"],
    bring: "Whatever you are currently building.",
    image: images.pair(1600),
  },
};

const event = (id: number, title: string, date: string, type: EventType, description: string): HubEvent => ({ id, title, date, type, description, ...formats[type] });

export const events: HubEvent[] = [
  event(1, "Project Kickoff Meeting", "2027-01-11", "Event", "Meet the team, pick a project and plan the first sprint."),
  event(2, "Sample workshop", "2027-01-13", "Workshop", "Sample entry: replace with a real workshop."),
  event(3, "Sample meetup", "2027-01-15", "Meetup", "Sample entry: replace with a real meetup."),
  event(4, "Sample design clinic", "2027-02-03", "Workshop", "Sample entry: replace with a real workshop."),
  event(5, "Sample demo day", "2027-02-26", "Event", "Sample entry: replace with a real demo day."),
  event(6, "Sample hack night", "2027-03-12", "Meetup", "Sample entry: replace with a real meetup."),
];

const milestones = (...items: [string, boolean][]) => items.map(([label, done]) => ({ label, done }));

export const projects: Project[] = [
  { id: 1, image: images.desk(1600), name: "Miva Innovation Hub Website", status: "In Progress", team: "Web team", description: "The Hub's own website: events, projects, sessions and a calendar.", about: "A home for the Hub, where members find events, follow projects, watch recorded sessions and see what is coming up.", stack: ["Next.js", "Tailwind CSS", "TypeScript"], roles: ["Frontend developer", "Backend developer", "Product designer", "Content writer"], milestones: milestones(["Design and front end", true], ["Backend and accounts", false], ["Testing with members", false], ["Public launch", false]) },
  { id: 2, image: images.writing(1600), name: "Sample planned project", status: "Planned", team: "Team to be named", description: "Sample entry: replace with a real project.", about: "Sample entry: describe the problem this project solves and who it is for.", stack: ["To be decided"], roles: ["Team lead", "Developer", "Designer"], milestones: milestones(["Research the problem", false], ["Plan the first version", false], ["Build and test", false]) },
  { id: 3, image: images.focus(1600), name: "Sample completed project", status: "Completed", team: "Team to be named", description: "Sample entry: replace with a real project.", about: "Sample entry: describe what was built and what the team learned.", stack: ["Add the tools used"], roles: ["Team lead", "Developer", "Designer"], milestones: milestones(["Planning", true], ["Build", true], ["Demo day", true]) },
];

export const sessions: Session[] = [images.classroom, images.writing, images.focus, images.pair, images.desk, images.group].map((image, i) => ({
  id: i + 1,
  title: `Sample session ${i + 1}`,
  date: "",
  description: "Recording details go here.",
  videoUrl: "",
  image: image(900),
}));

export const members: Member[] = [1, 2, 3, 4].map((n) => ({ id: n, name: `Sample member ${n}`, email: `member${n}@example.com`, role: n === 1 ? "Admin" : "Member", status: n === 4 ? "Deactivated" : "Active", ...(n === 2 && { teamId: 1, area: "Front end" }) }));

const team = (id: number, name: string, description: string, tools: string, areas: string[]): Team => ({
  id,
  name,
  description,
  tools,
  areas,
  questions: ["Why do you want to join this team?", "What would you like to learn or build?", "How much time can you give each week?"],
  leadName: id === 1 ? "Sample team lead" : "",
  leadEmail: id === 1 ? "lead@example.com" : "",
  leadStatus: id === 1 ? "Active" : "None",
});

export const teams: Team[] = [
  team(1, "Software Development", "Websites, platforms and mobile apps students actually use.", "Next.js, Flutter, APIs", ["Front end", "Back end", "Mobile"]),
  team(2, "Graphic and Product Design", "Visuals, research, flows and interfaces.", "Figma, user testing", ["Graphic design", "Product design"]),
  team(3, "AI and Data", "Models, dashboards and useful automation.", "Python, SQL, LLMs", ["AI", "Data"]),
  team(4, "Cloud and Security", "Ship it, keep it running and keep it safe.", "Linux, CI/CD, cloud", ["Cloud", "Security"]),
];

// Demo figures and copy: replace with real ones.
export const home = {
  hero: { title: "Where Miva students build", highlight: "real things.", text: "The Innovation Hub is the university's technical build team. Learn a skill, join a project and ship it together." },
  slides: [
    { image: images.pair(2200), alt: "Two students looking at a laptop together", position: "object-[25%_75%] sm:object-[center_75%]" },
    { image: images.builder(2200), alt: "A student working on a laptop at a tech event", position: "object-[center_30%]" },
    { image: images.group(2200), alt: "Students sitting together with laptops", position: "object-center" },
    { image: images.classroom(2200), alt: "A student with a laptop in a lecture room", position: "object-[center_35%]" },
  ],
  stats: [
    { value: "120+", label: "Student members" },
    { value: "8", label: "Active projects" },
    { value: "24", label: "Sessions run" },
    { value: "4", label: "Teams" },
  ],
  about: {
    title: "Online study doesn't have to be solo.",
    text: "The Hub gives you people to build with: a team, a mentor and a project with a real deadline. Members work the way product teams do.",
    points: ["Short sprints with clear tasks", "Code and design reviews from peers", "A demo at the end of every cycle"],
    image: images.group(1100),
  },
  tracksHead: { title: "Pick the craft you want to get good at.", text: "Every member joins one team, and project teams mix them." },
  stepsTitle: "From your first session to shipped work.",
  steps: [
    { title: "Join", text: "Sign up with your student email and ask to join a team. No experience needed." },
    { title: "Learn", text: "Attend workshops, or watch the recordings when your schedule allows." },
    { title: "Build", text: "Join a project team, take on a task and get your work reviewed." },
    { title: "Ship", text: "Release it, present it on demo day and add it to your portfolio." },
  ],
  weekly: {
    title: "A steady pace you can keep.",
    image: images.classroom(1100),
    items: [
      { when: "Monday", title: "Team stand-up", text: "Projects share progress and blockers." },
      { when: "Wednesday", title: "Skill workshop", text: "Hands-on, led by a member or guest." },
      { when: "Friday", title: "Open build hour", text: "Drop in, pair up and get unstuck." },
      { when: "Month end", title: "Demo day", text: "Teams show what they shipped." },
    ],
  },
  faqTitle: "Before you join.",
  faqs: [
    { question: "Who can join?", answer: "Any Miva Open University student, from any programme or level." },
    { question: "Do I need to know how to code?", answer: "No. Design, writing, research and project coordination are all part of building." },
    { question: "How much time does it take?", answer: "Plan for about three hours a week. Sessions are recorded for those who miss them." },
    { question: "Can I bring my own idea?", answer: "Yes. Pitch it at a kickoff or demo day and gather a team around it." },
  ],
  cta: { title: "Got an idea? Bring it.", text: "Find your team at the next kickoff.", image: images.focus(1400) },
};

export const settings = {
  calendarStart: "2027-01",
  calendarMonths: 2,
};

// Announcements, RSVPs and join requests are sample data until there are real accounts.
export type Announcement = { id: number; title: string; message: string; date: string; audience: "Everyone" | "Members" | "Admins"; visibility?: "Published" | "Draft"; teamId?: number };
export type Rsvp = { id: number; eventId: number; name: string; email: string; status: "Going" | "Attended" | "No show" };
export type JoinRequest = { id: number; projectId: number; name: string; email: string; role: string; note: string; status: "Pending" | "Approved" | "Declined" };

export const announcements: Announcement[] = [
  { id: 1, title: "Welcome to the Hub", message: "Sample announcement: introduce the next cycle and what members should do.", date: "2027-01-04", audience: "Everyone", visibility: "Published" },
  { id: 2, title: "Sample draft announcement", message: "Sample entry: not visible to members until published.", date: "2027-01-18", audience: "Members", visibility: "Draft" },
];

const person = (n: number) => ({ name: `Sample member ${n}`, email: `member${n}@example.com` });

export const rsvps: Rsvp[] = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ id: n, eventId: n <= 5 ? 1 : 2, ...person(n), status: "Going" }));

export const requests: JoinRequest[] = [
  { id: 1, projectId: 1, ...person(2), role: "Frontend developer", note: "Sample request: I want to help with the dashboard.", status: "Pending" },
  { id: 2, projectId: 1, ...person(3), role: "Product designer", note: "Sample request: I can work on the mobile layouts.", status: "Pending" },
  { id: 3, projectId: 2, ...person(5), role: "Developer", note: "Sample request: interested in this idea.", status: "Approved" },
];

export const teamRequests: TeamRequest[] = [
  { id: 1, teamId: 1, ...person(3), area: "Back end", experience: "I have tried it", answers: [{ question: "Why do you want to join this team?", answer: "Sample request: I want to learn how real products are built." }], link: "", date: "2027-01-05", status: "Pending" },
];

export const notices: Notice[] = ["admin", "team:1"].map((to, i) => ({ id: i + 1, to, text: "Sample member 3 asked to join Software Development.", date: "2027-01-05" }));

export const tasks: Task[] = [
  { id: 1, teamId: 1, title: "Sample task: set up the project", details: "Sample entry: clone the repository and run it on your laptop.", assignee: "member2@example.com", due: "2027-01-15", status: "Done" },
  { id: 2, teamId: 1, title: "Sample task: build the profile page", details: "Sample entry: replace with a real task.", assignee: "member2@example.com", due: "2027-01-22", status: "In progress" },
];

export const meetings: Meeting[] = [
  { id: 1, teamId: 1, title: "Sample team stand-up", date: "2027-01-11", time: "6:00 PM (WAT)", mode: "Online", place: "Link to be added", agenda: "Sample entry: progress, blockers and next steps." },
];

export const resources: Resource[] = [
  { id: 1, teamId: 1, title: "Sample starter guide", kind: "Guide", url: "https://nextjs.org/docs", description: "Sample entry: replace with your own material." },
];

export function formatDate(iso: string) {
  if (!iso) return "Date to be added";
  return new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}
