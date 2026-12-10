# Smart Lost & Found — Thal University

A responsive React + TypeScript (Vite) web app for reporting, searching and recovering lost belongings on campus.

## Status: redesigned front end (phase 1)

This version is a full UI and code-structure redesign. **Data is still stored in each visitor's browser (`localStorage`)** — reports, claims and notifications are not shared between users or devices, and there is no login. The secure Supabase backend (auth, database, storage, row-level security) is the planned phase 2. Do not enter sensitive personal information.

## What's included
- Public homepage: hero, live counts, how it works, recent items, categories
- Dashboard: stats, report-activity chart, category breakdown, recent activity, recently viewed
- Browse: search, type / category / status filters, sorting, load more, filters kept in the URL
- Item detail page, claim workflow (submit, withdraw, mark returned) and claim tracking
- Report lost / found forms with validation, photo upload (auto-resized), and clear error states
- Rule-based potential matches (category, brand, color, wording, location, dates)
- Notifications, safety center, toasts, confirmation dialogs, skeleton loading, empty states
- Accessible: skip links, labelled controls, focus-trapped dialogs, keyboard navigation, reduced-motion support

Existing browser data from the previous version keeps working (same storage keys).

## Project structure
```
src/
  App.tsx              routes (lazy-loaded pages)
  layouts/             PublicLayout, AppLayout (sidebar + top bar)
  pages/               Landing, Dashboard, Browse, ItemDetail, Report, MyReports, Matches, Claims, Notifications, Safety
  components/          ItemCard, ItemImage, Charts, ClaimDialog, Logo, ui/*
  store/               AppStore (data + persistence), Toast, Confirm
  lib/                 matching, image processing, constants, utils
  styles.css           design tokens and all styles
```

## Run locally
Requires Node.js 20+.
```bash
npm install
npm run dev
```

## Build / deploy (Vercel)
```bash
npm run build
```
`vercel.json` rewrites every route to `index.html` so deep links such as `/app/browse` work on refresh.

## Phase 2 (not built yet)
Connect Supabase Auth, PostgreSQL, Storage and RLS policies; move claims and notifications to the server; add admin/staff roles. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` only when that work starts. Never put a service-role key in front-end code.
