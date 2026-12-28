# Product Requirements Document (PRD) - Milkwell Smart Dairy

## Overview
Milkwell Smart Dairy is a digital dairy farm management and Milkwell machine service platform. It is **not** a milk delivery or online milk ordering application.

## User Roles

### A. Farmer
- Register and log in
- Create and manage multiple farms
- Add and manage animals
- Record daily milk production
- Manage feed and silage
- Record animal illnesses and treatments
- Manage calves and heifers
- Record sales, payments and expenses
- View reports and analytics
- Register Milkwell machines
- Raise machine complaints
- Track service requests
- Receive notifications

### B. Milkwell Employee
- View and manage customer accounts
- Assist farmers with account registration
- View machine registrations
- Receive and review complaints
- Prioritise complaints
- Assign complaints to service engineers
- Manage service regions
- Configure machine models and service schedules
- Track complaint and service status
- **Must not automatically receive access to farmers' private financial records**

### C. Service Engineer
- View assigned service jobs
- View customer and machine information required for servicing
- Update job status
- Add inspection notes
- Record repairs and replacement parts
- Upload service photographs
- Mark work as completed
- **Should only access assigned jobs unless additional permissions are explicitly granted**

## Core Features

### Farm Management
- Support multiple farms per account
- Strict farm-level data isolation
- Each farm: animals, milk records, feed inventory, silage records, expenses, sales, reports, staff

### Dashboard
- Total animals, cow count, buffalo count, calves and heifers
- Today's milk production, monthly milk production
- Total sales, revenue received, pending payments
- Total expenses, estimated operating profit (clearly distinguished)
- Upcoming reminders, recent activities
- Meaningful charts and graphs

### Animal Management
- Unique ID, ear tag, name, photograph
- Cow or buffalo, breed, gender, date of birth
- Mother's animal ID, purchase date, purchase price
- Categories: Calf, Heifer, Adult
- Statuses: Active, Sold, Deceased, Inactive
- Individual profiles: milk production, feed history, illness history, treatment history, breeding history, weight history

### Milk Production
- Record: animal, date, morning milk (litres), evening milk (litres), notes, person recording
- Auto-calculate daily milk totals
- Individual/farm-level production, daily/weekly/monthly graphs, production comparisons

### Feed Management
- Fields: feed name, category, quantity, unit, purchase cost, supplier, purchase date
- Show: available stock, total purchases, feed consumption, low-stock alerts

### Silage Management (separate from feed)
- Track: opening stock, new additions, consumption, wastage, closing stock, cost, supplier, storage location
- Calculation: Closing stock = Opening stock + Additions - Consumption - Wastage
- Maintain complete transaction history

### Illness and Health Records
- Record: animal, date, symptoms, diagnosis, veterinarian details, treatment, medicine, treatment cost, follow-up date, recovery status, attachments
- **Record-keeping feature, not AI veterinary diagnosis**

### Calves and Heifers
- Birth records, mother's animal ID, breed, gender, weight
- Growth history, feeding records, vaccination records, health records
- Breeding milestones
- Complete lifecycle history

### Sales and Financial Management
- **Sales**: customer, date, quantity, rate, total amount
- **Payments**: customer, payment date, amount received, payment method, related sale; support partial payments
- **Expenses**: category, description, amount, date, supplier/recipient, notes
- Currency: INR (₹)
- Show: total sales, money received, outstanding payments, total expenses, estimated operating profit
- Clearly distinguish sales value, payments received, outstanding receivables, expenses and estimated operating profit

### Milkwell Machine Management
- Register Milkwell machines
- Machine info: unique machine ID, model, customer, farm, purchase date, installation date, warranty details, last service date, next service date, current status
- ID format: MW-2026-000001 (configurable)
- QR codes for machine identification

### Machine Service and Complaint System
- Farmers raise complaints from registered machine profile
- Complaint details: machine, category, description, photographs/videos, date, priority
- Unique ticket ID
- Workflow: Farmer raises -> Employee reviews -> Sets priority -> Assigns engineer -> Engineer visits -> Records repairs/parts/photos -> Marks completed -> Farmer update -> Close after confirmation
- Statuses: Open, Under Review, Assigned, In Progress, Waiting for Parts, Resolved, Closed
- Complete status history

### Regional Service Management
- Configurable service regions (not hardcoded)
- Employee assignments, engineer assignments
- Customer locations, ticket routing, manual reassignment
- Engineer workload

### Service Reminders
- Configurable maintenance scheduling per machine model
- Development-only sample data (fictional)
- Authorised employees configure actual service schedules

### Reports and Analytics
- Milk production, animal productivity, feed consumption, silage inventory
- Animal illness, sales, payments, expenses, estimated profit
- Machine service history, complaint history
- Date filters, useful charts, PDF/CSV export

### Notifications
- Upcoming machine servicing, complaint status changes, engineer assignments
- Service completion, vaccination reminders, veterinary follow-ups
- Low feed stock, other farm reminders
- Android notification functionality

### Languages
- English, Hindi (initial)
- Architecture ready for Punjabi and other languages

### Offline Functionality
- SQLite for local storage
- Local record creation, offline editing
- Sync queue, automatic sync when internet returns
- Retry handling, duplicate prevention, conflict handling
- Sync status indicators

### Security
- Supabase authentication
- Role-based permissions
- Row Level Security
- Farm-level data isolation
- Secure file access
- Proper validation
- Audit logs for important administrative actions
- Never expose Supabase service-role key in the app
- Employees/Engineers must not access beyond their permissions
