# Database Schema - Milkwell Smart Dairy

## Overview

Relational database designed for Supabase PostgreSQL. RLS policies enforce farm-level isolation.

## Tables

| Table | Purpose |
|---|---|
| `profiles` | User profile + role (farmer/employee/engineer) |
| `farms` | Farmer-owned farms; linked to owner profile |
| `farm_members` | Links users to farms with role (owner/admin/viewer) |
| `animals` | Animal registry with lifecycle fields (category calf/heifer/adult; status active/sold/deceased/inactive) |
| `milk_records` | Milk production entries (animal, date, morning/evening litres, notes, recorded_by) |
| `feed_types` | Static feed name/category/unit lookup |
| `feed_inventory` | Feed stock per farm (quantity, unit, purchase cost, supplier, purchase date) |
| `feed_consumption` | Daily feed consumption records |
| `silage_inventory` | Silage stock; closing_stock = opening_stock + additions - consumption - wastage |
| `silage_transactions` | Complete silage transaction log (addition/consumption/wastage) |
| `illness_records` | Animal illness/treatment records (symptoms, diagnosis, vet details, treatment, cost, follow-up) |
| `breeding_records` | Breeding history |
| `animal_weight_records` | Weight tracking |
| `customers` | Farmer/customer contacts |
| `sales` | Sales entries (customer, date, quantity, rate, total) |
| `payments` | Payments received (customer, date, amount, method, related sale) |
| `expenses` | Expense entries (category, description, amount, date, supplier/recipient, notes) |
| `machine_models` | Machine model definitions (warranty months, service interval) |
| `machines` | Registered Milkwell machines; unique_machine_id (e.g. MW-2026-000001) |
| `maintenance_schedules` | Configurable per-machine-model schedules |
| `support_tickets` | Complaints/tickets with status workflow (open/under_review/assigned/in_progress/waiting_for_parts/resolved/closed) |
| `ticket_assignments` | Engineer assignments |
| `service_job_updates` | Service job status history (inspection notes, parts, photos, completed_at) |
| `service_regions` | Configurable service regions with engineer list |
| `notifications` | System notifications |
| `audit_logs` | Audit trail for admin actions |

## Indexes & constraints

- Primary keys on `id` for every table
- `profiles.id` = `auth.users.id`
- `farms.owner_id` → `profiles.id`
- `animals.farm_id` → `farms.id`; `animals.mother_id` → `animals.id`
- `milk_records.animal_id` → `animals.id`
- `feed_inventory.farm_id` → `farms.id`
- `silage_inventory.farm_id` → `farms.id`
- `illness_records.animal_id` → `animals.id`
- `breeding_records.animal_id` → `animals.id`
- `animal_weight_records.animal_id` → `animals.id`
- `customers.farm_id` → `farms.id`
- `sales.farm_id` → `farms.id`; `sales.customer_id` → `customers.id`
- `payments.farm_id` → `farms.id`; `payments.customer_id` → `customers.id`
- `expenses.farm_id` → `farms.id`
- `machines.farm_id` → `farms.id`; `machines.model_id` → `machine_models.id`
- `maintenance_schedules.model_id` → `machine_models.id`
- `support_tickets.farm_id` → `farms.id`; `support_tickets.machine_id` → `machines.id`

## RLS summary

- Farmer: own farms' data only
- Employee: support/registration data they are authorized to see
- Engineer: only assigned tickets/jobs
- Employees must not access farmers' private financial records beyond permissions

## Supabase storage buckets

- `machine_photos`: machine photos
- `complaint_attachments`: complaint photos/videos
- `profile_photos`: animal photographs
All buckets use RLS matching the corresponding table access rules.
