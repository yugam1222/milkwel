# Testing - Milkwell Smart Dairy

## Testing philosophy

- Test each phase before moving to the next.
- UI exists != feature complete. Verify database operations, permissions and business logic.
- Use real device/simulator for end-to-end flows.
- Offline behaviour must be actively tested (create records offline, reconnect, verify sync).

## Phase 1 testing checklist

- [ ] App launches successfully on Android emulator/device
- [ ] Navigation resolves all route files: (auth), (farmer), (employee), (engineer)
- [ ] Bottom tab navigator renders for farmer role
- [ ] Stack navigation renders for employee/engineer roles
- [ ] Auth flow: welcome -> login -> role-redirect works
- [ ] Role-based routing: each role lands in correct navigator
- [ ] Design tokens apply (green palette, rounded cards, spacing)
- [ ] SQLite database opens without errors
- [ ] No runtime TypeScript errors

## Ongoing testing practices

- Run `npx @expo/agent-cli lint` after every change.
- Run `npx @expo/agent-cli smoke --android` after significant UI additions.
- Test every mutation: write -> SQLite -> Supabase sync -> read back.
- Verify RLS: as each role, confirm only permitted data is visible.
- Test offline: enable airplane mode, create records, disable, verify sync.
- Test conflict handling: two devices edit same record offline, reconcile on sync.

## Security testing

- [ ] Supabase anon key never appears in bundle (check bundle output).
- [ ] RLS policies block farmer from accessing another farm's data.
- [ ] RLS policies block engineer from accessing unassigned tickets.
- [ ] Employee cannot access farmers' private financial records beyond permissions.
- [ ] Audit logs capture important administrative actions.

## Checklist for each phase

1. Unit level: helpers, formatters, stores pass typecheck.
2. Integration: screens connect to TanStack Query / SQLite without crashes.
3. End-to-end: complete flow from auth -> data create -> sync -> read -> display.
4. Role isolation: switch roles, confirm correct data visibility/access.
5. Offline: simulate network loss/gain, verify sync queue behaviour.
