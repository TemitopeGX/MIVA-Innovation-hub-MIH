<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/mih-logo-light.png">
  <img src="public/mih-logo.png" alt="Miva Innovation Hub" width="420">
</picture>

<br><br>

**Where Miva students build real things.**

The website for the Miva Innovation Hub, the technical build team at Miva Open University.

![Next.js](https://img.shields.io/badge/Next.js-16-0A3150?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-0A3150?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-0A3150?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0A3150?logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/status-demo-E83831)

[Screenshots](#screenshots) · [Features](#features) · [Getting started](#getting-started) · [Pages](#pages) · [Roadmap](#roadmap)

</div>

> [!IMPORTANT]
> This is a **front-end demo** used to show how the website will look and work. There is no backend or sign-in yet, so every page, including `/admin`, is open to anyone.

## Screenshots

| Landing page | Student: choose a team |
|:---:|:---:|
| <img src="docs/screenshots/home.jpg" alt="Landing page with the headline and photo carousel"> | <img src="docs/screenshots/student.jpg" alt="Student dashboard showing the four teams"> |
| **Team Lead dashboard** | **Admin content manager** |
| <img src="docs/screenshots/team-lead.jpg" alt="Team Lead overview with requests, members and tasks"> | <img src="docs/screenshots/admin.jpg" alt="Admin overview with content counts and checklist"> |

## Features

| | |
|---|---|
| **Visitors** | Landing page, events, projects, recorded sessions and a calendar |
| **Students** | Dashboard with RSVPs, joined projects, profile settings and one team of their choice |
| **Team Leads** | Their own dashboard: join requests, members, tasks, meetings, resources and announcements |
| **Admins** | Content manager for the whole site, plus adding teams, appointing leads and reviewing requests |

### Teams

| Team | Areas |
|---|---|
| Software Development | Front end, back end, mobile |
| Graphic and Product Design | Graphic design, product design |
| AI and Data | AI, data |
| Cloud and Security | Cloud, security |

Admins can add more teams at any time.

### How joining a team works

```mermaid
flowchart LR
    A[Student picks a team] --> B[Answers a few questions]
    B --> C{Team Lead or admin reviews}
    C -->|Approved| D[Student joins the team]
    C -->|Declined| E[Student can ask again]
```

The questions help the team get to know the student. There are no scores.

## Getting started

You need [Node.js](https://nodejs.org/) 20.9 or newer.

```bash
git clone https://github.com/TemitopeGX/MIVA-Innovation-hub-MIH.git
cd MIVA-Innovation-hub-MIH
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run lint` | Check the code |

### Trying the demo

Use one browser for all three roles, because the data is saved there.

1. Open `/dashboard/team` as a student and ask to join **Software Development**.
2. Open `/team` as the Team Lead and approve the request.
3. Go back to `/dashboard/team` to see the team and the notification.
4. Open `/admin/teams` to appoint a lead or add a team.

## Pages

| Route | What it is |
|---|---|
| `/` | Landing page |
| `/events`, `/projects`, `/sessions`, `/calendar` | Public content |
| `/register`, `/signin`, `/reset-password` | Account screens |
| `/dashboard` | Student area: overview, team, events, projects, sessions, calendar, profile |
| `/team` | Team Lead dashboard |
| `/team-signin`, `/team-invite` | Team Lead sign-in and invite screens |
| `/admin` | Content manager: events, projects, sessions, announcements, RSVPs, requests, teams, members, settings |
| `/admin-signin` | Admin sign-in screen |
| `/privacy`, `/terms`, `/cookies` | Legal placeholders |

## Project structure

```
src/
├── app/          Pages and layouts (Next.js App Router)
├── components/   Shared UI, plus admin/ and team/ dashboards
└── lib/          Demo data, saved content and team logic
public/           Hub logos
docs/             Screenshots for this page
```

## Design

| Colour | Hex |
|---|---|
| Navy | `#0A3150` |
| Red | `#E83831` |
| Tan | `#B79A7F` |

The typeface is Plus Jakarta Sans. Colours and fonts live in `src/app/globals.css`. The colours follow [miva.edu.ng](https://miva.edu.ng/), with the Hub's own layout.

## How the demo data works

- Starting content comes from `src/lib/data.ts`.
- Admin edits, teams, RSVPs and profiles are saved in the visitor's browser only, so other people do not see them.
- `/admin/settings` exports and imports the content as a file, and sets which months the calendar shows.
- The home page, footer and legal pages are built into the code.

## Roadmap

- [ ] Backend and database (FastAPI is the current plan)
- [ ] Sign-in, with admins and Team Leads limited to what they manage
- [ ] Real invite and notification emails
- [ ] Real Hub photos in place of the Unsplash stock images (`src/lib/images.ts`)
- [ ] Final text for the legal pages

---

<div align="center">

Miva Innovation Hub · Miva Open University

</div>
