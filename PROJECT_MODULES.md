# RentiGo – Module-wise implementation notes

## Module 1: Authentication and user management
Files: `src/routes/auth.js`, `src/middleware/auth.js`

Registration validates required fields, checks email shape and password length, hashes passwords with bcrypt, and creates customer accounts. Login verifies the password hash and stores a limited public user object in the session. `requireRole` protects owner/admin endpoints.

## Module 2: Vehicle catalogue and fleet management
Files: `src/routes/vehicles.js`, `public/app.js`

Public users can browse only approved and available vehicles. Search filters include text, type, fuel, location and maximum daily price. Owners can add listings, update availability and remove a vehicle from public listings. Admin approval is required before a new listing becomes visible.

## Module 3: Booking and pricing
Files: `src/routes/bookings.js`

Customers submit a vehicle and date range. The server validates dates and rental plan, computes the total, checks overlapping requests and stores a pending booking. Owners/admins can move a booking through approved, active and completed states or reject/cancel it.

## Module 4: Admin and analytics
Files: `src/routes/admin.js`, `public/app.js`

Administrators see summary KPIs, manage user roles, approve/reject vehicles and inspect booking records. Monthly booking and confirmed-revenue summaries are generated using SQLite aggregation.

## Module 5: User interface
Files: `public/index.html`, `public/styles.css`, `public/app.js`

The responsive single-page interface contains the public catalogue, search filters, login/register dialogs, booking dialog and role-specific dashboards. API calls are centralized in the `api()` helper.

## Requirement coverage
| Requirement | Implementation |
|---|---|
| Two-wheelers and four-wheelers | `vehicles.type` (`2W`, `4W`) |
| Daily/weekly/monthly rental | `duration_type` and server pricing logic |
| Search and filters | `GET /api/vehicles` |
| Availability management | `vehicles.availability` |
| Booking approval | `PATCH /api/bookings/:id/status` |
| Maintenance block | Availability set to `maintenance` |
| User/agency management | Admin users endpoint and role update |
| Vehicle listing approval | Admin vehicle approval endpoint |
| Analytics | Admin stats and monthly aggregation |
| Responsive web interface | CSS media queries |
