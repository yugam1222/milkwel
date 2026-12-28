# Security - Milkwell Smart Dairy

## Security priorities

- Supabase authentication (email/password)
- Role-based permissions with Row Level Security (RLS)
- Farm-level data isolation
- Secure file access
- Audit logs for administrative actions
- Never expose Supabase service-role key in the Android app
- Employees/Engineers must not access beyond their permissions

## Key implementations

### Supabase
- Use Supabase JS client with **anon key only** in the app.
- Service-role key stored in backend (not in app bundle).
- All Supabase queries use RLS policies.

### Row Level Security (RLS)
- Every table has RLS policies that filter by user role and farm_id.
- Example: `milk_records` SELECT only rows where `farm_id = current_user.farm_id`.
- INSERT/UPDATE/DELETE permissions are role-specific.

### Data isolation
- `farms` table: `owner_id` -> `profiles.id`
- `farm_members`: links users to farms with role (owner/admin/viewer)
- All tables reference `farm_id` where applicable.
- RLS policies use `current_user` context to determine access.

### Authentication
- Email/password registration and login.
- Password reset via Supabase.
- Optional magic link for simpler farmer onboarding.
- Auth session persisted in SQLite for offline use.

### Authorization
- After login, app reads `profiles.role` and `profiles.farm_id`.
- Root layout uses conditional navigation:
  - `(auth)` -> `(farmer)`, `(employee)`, `(engineer)` based on role.
  - Farmer area has bottom tab navigator.
  - Employee/Engineer areas use stack navigation.
- Role checks in services before allowing actions.

### File access
- Machine photos stored in `machine_photos` bucket.
- Farmer can upload photos of their own machines; engineers can view assigned machines' photos.
- Complaint attachments stored in `complaint_attachments`; access controlled by ticket assignment.
- All storage access uses RLS policies matching table access.

### Audit logging
- `audit_logs` table captures table name, row ID, action (insert/update/delete), old/new values, performed_by, performed_at.
- Inserted via service layer for any admin action.

## Security checklist

- [ ] Supabase anon key only in app bundle (never service role)
- [ ] RLS policies defined for all tables with farm-level filtering
- [ ] Role-based navigation: auth -> role-specific navigator
- [ ] Employees cannot access farmers' private financial records
- [ ] Engineers only see tickets they are assigned to
- [ ] Audit logs capture important administrative actions
- [ ] App bundle size checked for accidental key exposure
- [ ] Test as each role to verify data isolation
- [ ] Regular security review before each phase completion
