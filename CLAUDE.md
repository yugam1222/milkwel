# Milkwell Smart Dairy - Project Guide

This is the Milkwell Smart Dairy Android application (Expo / React Native). It is a digital dairy farm management and Milkwell machine service platform.

## Commands

Use the Expo CLI agent tools:
- `npx @expo/agent-cli status` — SDK version, project state
- `npx @expo/agent-cli install <pkg>` — install SDK-compatible package
- `npx @expo/agent-cli typecheck` — TypeScript check
- `npx @expo/agent-cli lint` — lint
- `npx @expo/agent-cli smoke --android` — bundle + device check

## Project structure

- `src/app/` — Expo Router routes (every file there is a screen; `_layout.tsx` defines navigators)
- `src/components/` — reusable UI components
- `src/theme/` — design tokens (colors, spacing, typography)
- `src/store/` — Zustand stores
- `src/services/` — Supabase, sync, notification services
- `src/data/` — SQLite models and schemas
- `docs/` — PRD, architecture, schema, roadmap, testing, security

## Key decisions (Phase 1)

- Expo SDK 58 (see package.json).
- Expo Router for all navigation.
- Green and white design palette; rounded cards; mobile-first.
- Supabase for auth/DB (never expose service-role key in app).
- SQLite (Expo SQLite) for offline local storage; TanStack Query for data fetching.
- Roles: farmer, milkwell employee, service engineer. Role-based routing after auth.
- English and Hindi only in Phase 1; add Punjabi later.

## Rules

- Work phase by phase; do not build everything at once.
- Do not claim a feature is complete just because the UI exists. Verify database operations, permissions and business logic.
- Never hardcode credentials or API keys.
- Development sample data must be clearly labelled.
- Keep components reusable.
- Never expose the Supabase service-role key in the app.
- Employees/Engineers must not access farmers' private financial records beyond permissions.

Read AGENTS.md at repo root for all Expo-specific guidance.
