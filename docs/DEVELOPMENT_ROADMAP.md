# Development Roadmap - Milkwell Smart Dairy

## Phase 1 - Foundation (this phase)

- [x] Expo project initialized with TypeScript
- [x] CLAUDE.md, PRD.md, Architecture.md, Database Schema
- [ ] Design system: green/white palette, rounded cards, spacing tokens
- [ ] Supabase configuration: anon key setup, auth flow
- [ ] Role definitions: farmer / milkwell employee / service engineer
- [ ] Navigation: (auth) -> (farmer) / (employee) / (engineer) redirect
- [ ] Bottom tab navigator for farmer area (dashboard, farms, animals, milk, feed, silage, finance, machines)
- [ ] Stack navigation for employee and engineer areas
- [ ] Language support: English + Hindi initial, Punjabi architecture ready
- [ ] Basic SQLite setup (offline cache skeleton)
- [ ] Test: app launches, auth flow works, navigation routes resolve

## Phase 2 - Farm Management, Animals & Production

- Farm CRUD per account
- Animal add/manage per farm (with lifecycle category/status changes)
- Milk production recording + auto daily totals
- Feed inventory management + consumption tracking
- Silage management with closing stock calculation
- Illness & treatment records
- Calf/heifer lifecycle tracking
- Reports: milk production, animal productivity

## Phase 3 - Finance

- Sales recording (customer, date, quantity, rate, total)
- Payments with partial support + payment methods
- Expenses with categories
- Dashboard: total sales, money received, outstanding, total expenses, estimated operating profit
- All amounts in INR (₹)
- Reports: sales, payments, expenses, profit

## Phase 4 - Machine Management & QR Codes

- Machine registration per farm
- Configurable ID format MW-YYYY-XXXXX
- QR code generation for each machine
- Machine profiles with purchase/install dates, warranty, service dates
- Machine status tracking

## Phase 5 - Complaint System & Employee/Engineer Interfaces

- Farmer raises complaint from machine profile
- Unique ticket ID generation
- Status workflow: Open -> Under Review -> Assigned -> In Progress -> Waiting for Parts -> Resolved -> Closed
- Employee: review, prioritize, assign to regional engineer
- Engineer: view assigned jobs, add inspection notes, record parts/photos, mark complete
- Regional service management (configurable regions + engineer assignments)
- Complete status history for tickets

## Phase 6 - Offline, Notifications & Reports

- SQLite-first offline record creation
- Sync queue: enqueue on write, flush on connectivity return
- Retry handling + conflict prevention
- Duplicate prevention on sync
- Notifications: upcoming servicing, complaint status changes, engineer assignments, service completion, vaccination reminders, veterinary follow-ups, low feed stock
- PDF/CSV export for production reports
- Date-filterable charts across all report types

## Phase 7 - Testing, Security & Performance

- Security review: RLS policies verified, no service-role key exposure
- Role-based permission testing across all screens
- Farm-level data isolation verification
- End-to-end tests for critical flows
- Performance: app start time, list render speed, chart rendering
- Accessibility checks
- Bug fixes from testing

## Phase 8 - Production Build & Play Store

- Generate release APK/AAB via EAS Build
- Google Play Store listing preparation (screenshots, descriptions, privacy)
- App icon + splash screen finalized
- App signing configuration
- Beta test with real farmers (if applicable)
- Submit to Play Store
- Post-launch monitoring plan
