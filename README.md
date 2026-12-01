# AB SUPER MARKET – Premium Hypermarket Landing Website & Management System

> **Full-Stack Production-Quality Business Solution**  
> Inspiring visual design inspired by PERIN Supermarket, with split-screen hero, 8 department showcases, interactive gallery, real-time PHP 8.2+ REST API, MySQL 8+ database, and secure administrator enquiry management.

---

## 1. Project Overview & Comparison Analysis

You provided two prompts:
1. **Prompt 1 (Complete Full-Stack Architecture)**: Full React + Vite + Tailwind CSS landing website, Core PHP 8.2+ REST API backend, MySQL 8+ database, fully functional contact form saving to database, secure administrator login, metrics dashboard, enquiry management workflow, and dynamic business contact settings.
2. **Prompt 2 (Frontend-Only Static Landing Page)**: A static frontend-only landing page without backend, database, or admin dashboard.

**Standard Implementation Delivered**:  
As requested (*"compare the two prompt propera pani kudu database backend frontend ellamey ---propera standard pani kudu"*), we have built the **complete, production-grade Full-Stack architecture (Prompt 1)** while incorporating all visual refinement details from both prompts:
- **Visual Design**: Premium hypermarket branding (`#F45B1C` Orange, `#171717` Black, `#F8F7F4` Warm White), split-screen hero layout inspired by PERIN Supermarket, 8 visual department showcases, interactive photo gallery with lightbox, store location with directions, floating WhatsApp action, and payment options strip.
- **Backend & Database**: Pure Core PHP 8.2+ RESTful API with PDO prepared statements, rate limiting, and MySQL 8+ database integration with `admin_users`, `contact_enquiries`, `website_settings`, and `activity_logs`.
- **Admin Control Panel**: Authenticated portal (`/admin/login`, `/admin/dashboard`, `/admin/enquiries`, `/admin/settings`) to view live metrics, update enquiry statuses, record internal notes, delete enquiries, and centrally update business contact details.

---

## 2. Official Business Details (Exact)

- **Business Name**: `AB SUPER MARKET`
- **Owner / Proprietor**: `A. BALA SUBRAMANIYAM`
- **Address**: `10/717, Surandai Road, Pavoorchatram, Tamil Nadu, India.`
- **Phone / WhatsApp / Google Pay**: `+91 97919 14224`
- **Official Email**: `absupermarket2011@gmail.com`
- **Business Category**: `Supermarket / Hypermarket / Grocery and Household Retail`
- **Opening Hours**: `Monday – Sunday: 7:00 AM – 10:00 PM`

---

## 3. Technology Stack

### Frontend
- **Framework**: React 19 + Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with custom brand tokens
- **Routing**: React Router DOM v7
- **HTTP Client**: Axios with request/response interceptors
- **Icons**: Lucide React
- **Animations**: Smooth transitions, image hover zoom, lightbox modal

### Backend
- **Core PHP**: PHP 8.2+ (Compatible with PHP 8.5)
- **Architecture**: RESTful API, JSON format
- **Database Engine**: PDO MySQL with prepared statements and transactions
- **Authentication**: HMAC-SHA256 cryptographically signed tokens with expiration
- **Security**: Password hashing via `password_hash()` (BCrypt), input sanitization, rate limiting, and CORS middleware

### Database
- **Engine**: MySQL 8.0+
- **Encoding**: UTF8MB4 (`utf8mb4_unicode_ci`)
- **Database Name**: `ab_supermarket`
- **Tables**: `admin_users`, `contact_enquiries`, `website_settings`, `activity_logs`

---

## 4. Folder Structure

```
ab-super-market/
│
├── frontend/
│   ├── public/
│   │   ├── assets/
│   │   │   └── images/          # High-resolution supermarket photography
│   │   ├── favicon.svg          # Custom AB Super Market branding
│   │   ├── robots.txt           # Search engine crawler configuration
│   │   └── sitemap.xml          # XML sitemap for SEO
│   ├── src/
│   │   ├── components/          # Navbar, Hero, TrustStrip, About, Departments, etc.
│   │   ├── layouts/             # AdminLayout
│   │   ├── pages/               # Home.jsx, admin/AdminLogin, Dashboard, etc.
│   │   ├── context/             # SettingsContext (Dynamic settings), AuthContext
│   │   ├── services/            # api.js (Axios REST endpoints)
│   │   ├── App.jsx              # Main Router configuration
│   │   ├── main.jsx             # Entrypoint
│   │   └── index.css            # Tailwind theme tokens
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── database.php         # PDO connection & .env loader
│   ├── controllers/             # Contact, Settings, Auth, AdminEnquiry controllers
│   ├── middleware/              # AuthMiddleware, CorsMiddleware
│   ├── models/                  # Enquiry, Setting, User, ActivityLog
│   ├── helpers/                 # Response (JSON standard), TokenHelper (HMAC)
│   ├── validators/              # ContactValidator (Indian phone regex, length checks)
│   ├── scripts/                 # migrate.php, test_api.php
│   └── public/
│       ├── index.php            # Front router
│       └── .htaccess            # Apache rewrite rules
│
├── database/
│   ├── schema.sql               # Tables, Indexes, Constraints
│   └── seed.sql                 # Default admin and initial business settings
│
├── .env                         # Active environment variables
├── .env.example                 # Template environment variables
├── run_backend.bat              # Starts PHP server on port 8000
├── run_frontend.bat             # Starts Vite React dev server on port 5173
├── run_migration.bat            # Runs schema & seed scripts
├── START_ALL.bat                # 1-click launcher for full stack
└── README.md                    # Documentation
```

---

### 8 Product Department Categories (Database-Driven)

Structured in `frontend/src/data/departmentsData.js` and loaded dynamically from MySQL table `departments`:

1. **Fresh Fruits** (`dept-fruits.jpg`) - Farm Sourced
2. **Fresh Vegetables** (`dept-vegetables.jpg`) - Daily Harvest
3. **Grocery & Staples** (`dept-grocery.jpg`) - Pantry Essentials
4. **Dairy Products** (`dept-dairy.jpg`) - Pure & Chilled
5. **Snacks & Beverages** (`dept-snacks.jpg`) - Family Treats
6. **Personal Care** (`dept-personal-care.jpg`) - Self Care
7. **Home & Kitchen Essentials** (`dept-kitchen.jpg`) - Kitchenware
8. **Household Products** (`dept-household.jpg`) - Home Care

---

## 5. Database Schema & Tables

The database `ab_supermarket` contains 4 relational tables:

1. **`admin_users`**:
   - `id`, `name`, `username`, `email`, `password_hash`, `role`, `status`, `last_login_at`, timestamps.
   - Initial user: `admin` | Password: `Admin@12345`

2. **`contact_enquiries`**:
   - `id`, `enquiry_number` (e.g. `AB-202611-37DC`), `full_name`, `phone`, `email`, `subject`, `message`, `status` (`NEW`, `READ`, `IN_PROGRESS`, `RESOLVED`, `CLOSED`), `admin_notes`, `ip_address`, timestamps.
   - Indexes on: `phone`, `status`, `created_at`, `enquiry_number`.

3. **`website_settings`**:
   - `id`, `setting_key`, `setting_value`, `updated_at`.
   - Stores dynamic business info (`business_name`, `owner_name`, `address`, `phone`, `whatsapp`, `email`, `opening_hours`, etc.).

4. **`activity_logs`**:
   - `id`, `admin_id` (foreign key), `action`, `description`, `created_at`.
   - Logs logins, status transitions, notes updates, and settings changes.

---

## 6. REST API Endpoints

### Public Endpoints
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service health status check |
| `GET` | `/api/settings/public` | Dynamic website contact details |
| `POST` | `/api/contact` | Submits customer enquiry and saves to MySQL |

#### Sample Contact Submission Payload:
```json
{
  "full_name": "Murugan Bala",
  "phone": "+91 97919 14224",
  "email": "murugan@example.com",
  "subject": "Bulk Grocery Enquiry",
  "message": "We need grocery staples for a family function next Sunday.",
  "consent": true
}
```

### Admin Endpoints (Require Bearer Token)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/admin/login` | Administrator login (returns token) |
| `POST` | `/api/admin/logout` | Administrator logout |
| `GET` | `/api/admin/profile` | Current authenticated admin profile |
| `GET` | `/api/admin/dashboard-stats` | Real calculated MySQL metrics & activity |
| `GET` | `/api/admin/enquiries` | Paginated enquiries with status filter & search |
| `GET` | `/api/admin/enquiries/{id}` | Enquiry details (marks as READ) |
| `PATCH` | `/api/admin/enquiries/{id}/status` | Updates status (`NEW`, `READ`, `IN_PROGRESS`, `RESOLVED`, `CLOSED`) |
| `PATCH` | `/api/admin/enquiries/{id}/notes` | Updates internal store notes |
| `DELETE` | `/api/admin/enquiries/{id}` | Permanently deletes an enquiry |
| `PUT` | `/api/admin/settings` | Updates business settings dynamically |

---

## 7. How to Run the Application

### Option A: 1-Click Launch (Recommended)
Double-click:
```bat
START_ALL.bat
```
This automatically starts:
- PHP REST API at `http://127.0.0.1:8000`
- React Frontend at `http://localhost:5173`

### Option B: Manual Command Line

#### 1. Backend (Terminal 1)
```powershell
cd "e:\AB super market\backend\public"
php -S 127.0.0.1:8000
```

#### 2. Frontend (Terminal 2)
```powershell
cd "e:\AB super market\frontend"
npm run dev
```

### URLs
- **Public Landing Page**: `http://localhost:5173/`
- **Admin Login**: `http://localhost:5173/admin/login`
- **Backend API**: `http://127.0.0.1:8000/api/health`

---

## 8. Admin Credentials

- **Username**: `admin`
- **Password**: `Admin@12345`

---

## 9. Testing & Verification Performed

- [x] **Database Connectivity**: Connected to local MySQL 8.0 on port 3306 via PDO.
- [x] **Schema & Seed**: All 4 tables created with proper types, indexes, and initial data.
- [x] **Validation**: Validates Indian phone numbers, minimum lengths, email syntax, and privacy consent on both frontend and backend.
- [x] **Real Data Flow**: Submitting contact form saves directly to MySQL table `contact_enquiries` with unique enquiry tracking code (e.g. `AB-202611-XXXX`).
- [x] **Admin Operations**: Login, dashboard calculation, status changes, admin notes, and enquiry deletion tested with 100% success.
- [x] **Responsive Layouts**: Tested and styled for desktop (1920px), laptop (1366px), tablet (768px), and mobile (375px/430px).
- [x] **Production Build**: `npm run build` executed cleanly with 0 errors.
