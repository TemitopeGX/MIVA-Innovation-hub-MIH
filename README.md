# Miva Innovation Hub

Website for the Miva Innovation Hub, a technical build team at Miva Open University.
Built with Next.js (App Router) and Tailwind CSS. It uses the colours of [miva.edu.ng](https://miva.edu.ng/) with its own layout.

## Run

```
npm install
npm run dev
```

Open http://localhost:3000.

## Pages

| Route | What it is |
|---|---|
| `/` | Landing page |
| `/dashboard/team` | Students choose one team and answer a few get-to-know-you questions (no scores) |
| `/team` and its sub-pages | Team Lead dashboard: overview, join requests, members, tasks, meetings, resources, announcements and team details |
| `/team-signin`, `/team-invite` | Team Lead screens (not connected yet) |
| `/admin/teams`, `/admin/team-requests` | Add teams, appoint leads, review requests |
| `/register`, `/signin`, `/reset-password` | Account screens |
| `/dashboard` and its sub-pages | Member area with a sidebar: overview, events, projects, sessions, calendar, profile |
| `/events`, `/projects`, `/sessions`, `/calendar` | Member content |
| `/admin` | Content manager: events, projects, sessions, announcements, RSVPs, join requests, members and settings |
| `/admin-signin` | Admin sign-in screen (not connected yet) |
| `/privacy`, `/terms`, `/cookies` | Legal placeholders |

## Design tokens

Colours and fonts are in `src/app/globals.css`: navy `#0A3150`, red `#E83831`, tan `#B79A7F`;
Plus Jakarta Sans throughout.

## Not done yet

This is the front end only.

- Team Lead invites and notification emails are screens only: nothing is sent, and a lead is not really restricted to their team.
- No backend or database. The draft mentions FastAPI for this.
- No authentication: every page, including `/admin`, is open to anyone.
- The original content is demo data in `src/lib/data.ts`. Admin edits, RSVPs, joined projects and profile are saved in the visitor's browser only, so other people do not see them. `/admin/settings` exports and imports the content as a file.
- The home page, footer and legal pages rarely change, so they are built into the code (`src/lib/data.ts` for the home page) and are not in the admin.
- `/admin/settings` sets the calendar's first month and how many months show (1 to 3).
- Legal pages need real text.
- Photos are Unsplash stock (`src/lib/images.ts`); swap in real Hub photos.
- The Hub logo is `public/mih-logo.png` (`mih-logo-light.png` for dark backgrounds).
- The Miva logos load from the university's website storage.
