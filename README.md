# RentiGo – Vehicle Rental Management System

A full-stack academic project for renting two-wheelers and four-wheelers. Includes customer, rental owner and administrator workflows.

## 1. Technology stack
- Frontend: HTML5, CSS3, vanilla JavaScript
- Backend: Node.js, Express.js, REST APIs
- Database: SQLite (`better-sqlite3`)
- Authentication: Express sessions and bcrypt password hashing

SQLite is used instead of MongoDB/PostgreSQL to keep local setup simple: no separate database server is needed. The database is created automatically on first run.

## 2. Requirements
- Windows 10/11
- Node.js 18 or later (Node.js 20 LTS recommended)
- Internet connection for the first dependency installation

## 3. Run on Windows
1. Extract the ZIP file.
2. Open the extracted `rentigo` folder.
3. Click the address bar in File Explorer, type `cmd`, and press Enter.
4. Run:
   ```bash
   npm install
   npm start
   ```
5. Open `http://localhost:3000` in Chrome or Edge.

For development with automatic server restart, run `npm run dev`.

## 4. Demo accounts
| Role | Email | Password |
|---|---|---|
| Admin | admin@rentigo.com | Admin123! |
| Rental owner | owner@rentigo.com | Owner123! |
| Customer | customer@rentigo.com | User123! |

Use the owner account to add vehicles. New listings remain pending until an admin approves them. Use the customer account to make bookings.

## 5. Modules
### Customer
- Registration and login
- Vehicle catalogue, keyword search and filters
- Vehicle details in listing cards
- Date-based booking requests
- Booking history and cancellation of pending/approved requests

### Rental owner
- Owner dashboard and fleet overview
- Add vehicle listings
- Set daily, weekly and monthly prices
- Set availability or mark vehicles for maintenance
- Approve/reject requests, start rentals and complete rentals

### Administrator
- System dashboard and KPI summary
- User and role management
- Approve/reject vehicle listings
- View bookings and monthly booking/revenue analytics

### Shared services
- Session-based login and logout
- Password hashing
- Role-based API authorization
- Server-side input validation
- Date-overlap booking checks
- SQLite relational database and indexes

## 6. Project structure
```
rentigo/
├── data/                  # SQLite database and session store (created at runtime)
├── public/
│   ├── index.html          # Main UI and dialogs
│   ├── styles.css          # Responsive styles
│   └── app.js              # Frontend logic and API integration
├── src/
│   ├── database.js         # Schema and demo seed data
│   ├── middleware/auth.js  # Authentication and error middleware
│   └── routes/
│       ├── auth.js         # Registration/login/logout
│       ├── vehicles.js     # Vehicle catalogue and owner CRUD
│       ├── bookings.js     # Booking lifecycle and conflict checks
│       └── admin.js        # Admin users, approvals and analytics
├── server.js
├── package.json
└── README.md
```

## 7. REST API overview
All endpoints are prefixed with `/api`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | Health check |
| POST | `/auth/register` | Public | Customer registration |
| POST | `/auth/login` | Public | Login |
| GET | `/auth/me` | Public | Current session |
| POST | `/auth/logout` | Logged in | Logout |
| GET | `/vehicles` | Public | Browse/filter approved vehicles |
| GET | `/vehicles/:id` | Public/authorized | Vehicle detail |
| GET | `/vehicles/mine` | Owner | Owner fleet |
| POST | `/vehicles` | Owner | Add listing |
| PUT | `/vehicles/:id` | Owner | Update listing |
| PATCH | `/vehicles/:id/availability` | Owner | Availability/maintenance |
| DELETE | `/vehicles/:id` | Owner | Remove from listings |
| GET | `/bookings/mine` | Logged in | Relevant booking list |
| POST | `/bookings` | Customer | Create booking request |
| PATCH | `/bookings/:id/status` | Owner/Admin | Change booking status |
| GET | `/admin/stats` | Admin | Dashboard KPIs |
| GET | `/admin/users` | Admin | User list |
| PATCH | `/admin/users/:id/role` | Admin | Change user role |
| GET | `/admin/vehicles` | Admin | All vehicle listings |
| PATCH | `/admin/vehicles/:id/approval` | Admin | Approve/reject listing |
| GET | `/admin/analytics` | Admin | Monthly analytics |

## 8. Database design
- `users`: customer, owner and admin accounts.
- `vehicles`: vehicle specifications, prices, location, approval and availability.
- `bookings`: customer, vehicle, rental dates, duration, amount and status.

Relationships:
- One owner can list many vehicles.
- One customer can create many bookings.
- One vehicle can have many bookings over different date ranges.

## 9. Booking price calculation
- Daily: number of rental days × daily price.
- Weekly: complete weeks × weekly price + remaining days × daily price.
- Monthly: ceiling(number of rental days ÷ 30) × monthly price.

The end date is treated as the checkout date and is not included as a rental day. The system checks overlapping pending, approved and active bookings before creating a request, and checks again before owner/admin approval.

## 10. Important notes and limitations
- This is a Phase 1 academic implementation, not a production payment platform.
- No online payment, GPS tracking, insurance claims, SMS/email notifications or native mobile app are included, matching the stated out-of-scope items/future enhancements.
- Demo credentials are for local demonstration only. Before deployment, set a strong `SESSION_SECRET`, use HTTPS, configure secure cookies, add CSRF protection, stronger validation, backups, logging and production database hosting.
- The demo seed vehicles use sample details and sample image URLs. Replace these with verified vehicle data before a real deployment.
- Vehicle editing API is available for owner records; the initial interface focuses on adding and managing availability. Additional edit UI can be added as a future enhancement.

## 11. Suggested testing sequence
1. Log in as owner and add a vehicle.
2. Log in as admin and approve the new vehicle.
3. Log in as customer and book the vehicle for a date range.
4. Try creating a second overlapping booking; the API should reject it.
5. Log in as owner and approve the request, then start and complete the rental.
6. Log in as admin and review dashboard KPIs and monthly analytics.

## 12. Academic deliverables
This ZIP contains the runnable application source, database initialization, REST API modules, responsive UI, demo seed data and technical documentation. Prepare your own screenshots, testing evidence, project report and presentation based on your institution's submission format.
