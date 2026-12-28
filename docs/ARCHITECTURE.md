# Architecture - Milkwell Smart Dairy

## High-level view

```
+---------------------- Android app (Expo) ----------------------+
| UI layer (Expo Router screens + reusable components)     |
| State layer (Zustand for session/UI, TanStack Query for server data)
| Data layer: Supabase JS client (auth + remote data, anon key only)
|               Expo SQLite (local/offline cache & sync queue)
+----------------------------------------------------------+
                  Supabase (cloud Postgres)
                 - Auth (email/password)
                 - RLS policies
                 - Storage buckets
```

## Technology choices

| Choice | Why |
|---|---|
| Expo SDK 58 + React Native | One JavaScript codebase for Android, EAS handles native builds |
| Expo Router | File-based navigation, deep links |
| TypeScript | Catches type errors before the app ships |
| Supabase | Managed Postgres + auth + storage + RLS |
| Expo SQLite | Real offline support: local records and a sync queue |
| TanStack Query | Fetching, caching and refetching of server data |
| Zustand | Session/UI state without boilerplate |

## Folder structure

- `src/app/` — Expo Router routes
- `src/components/` — reusable UI
- `src/theme/` — design tokens
- `src/store/` — Zustand stores
- `src/services/` — Supabase, sync, notifications
- `src/data/` — SQLite schema and local models
- `docs/` — PRD, architecture, schema, roadmap, testing, security

## Navigation and role-based routing

- `(auth)` group: unauthenticated screens (login, register)
- After sign-in, app reads `profiles.role` and redirects to `(farmer)`, `(employee)` or `(engineer)`
- Farmer area has bottom tab navigator; employee/engineer use stack navigation

## Data flow

1. Screens call typed helpers in `src/services/`
2. Server data via TanStack Query; Supabase client uses anon key only (never service-role key)
3. Mutations write to SQLite first (offline-first) and enqueue a sync job; sync engine pushes to Supabase when connectivity returns
4. RLS policies on Postgres enforce farm-level isolation

## Phases

Phase 1 (foundation): navigation skeleton, design system, auth, role routing.
Later phases add farm/animal/milk data, finance, machines, complaints, offline sync, notifications, reports, production build.
See docs/DEVELOPMENT_ROADMAP.md.
