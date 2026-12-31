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
| `/register`, `/signin`, `/reset-password` | Account screens |
| `/dashboard` and its sub-pages | Member area with a sidebar: overview, events, projects, sessions, calendar, profile |
| `/events`, `/projects`, `/sessions`, `/calendar` | Member content |
| `/admin` | Manage events, projects, sessions and users |
| `/privacy`, `/terms`, `/cookies` | Legal placeholders |

## Design tokens

Colours and fonts are in `src/app/globals.css`: navy `#0A3150`, red `#E83831`, tan `#B79A7F`;
Plus Jakarta Sans throughout.

## Not done yet

This is the front end only.

- No backend or database. The draft mentions FastAPI for this.
- No authentication: every page, including `/admin`, is open to anyone.
- Content in `src/lib/data.ts` and `src/app/page.tsx` is demo data. RSVPs, joined projects, profile and the calendar range are saved in the browser only; other admin edits reset on reload.
- The calendar starts at January 2027. `/admin` sets how many months show (1 to 3).
- Legal pages need real text.
- Photos are Unsplash stock (`src/lib/images.ts`); swap in real Hub photos.
- The Hub logo is `public/mih-logo.png` (`mih-logo-light.png` for dark backgrounds).
- The Miva logos load from the university's website storage.
