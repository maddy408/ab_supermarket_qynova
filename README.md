# AB SUPER MARKET – Supermarket Landing Website

> Public display website for **AB Super Market** in Pavoorchatram, featuring a responsive React + Vite landing page, Core PHP 8.2+ read-only REST API, and MySQL 8+ database for store display settings and product departments.

---

## 1. Official Business Details

- **Business Name**: `AB SUPER MARKET`
- **Owner / Proprietor**: `A. BALA SUBRAMANIYAM`
- **Address**: `10/717, Surandai Road, Pavoorchatram, Tamil Nadu, India.`
- **Phone / WhatsApp / Google Pay**: `+91 97919 14224`
- **Official Email**: `absupermarket2011@gmail.com`
- **Business Category**: `Supermarket / Hypermarket / Grocery and Household Retail`
- **Opening Hours**: `Monday – Sunday: 7:00 AM – 10:00 PM`

---

## 2. Technology Stack

### Frontend
- **Framework**: React 19 + Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing**: React Router DOM v7
- **HTTP Client**: Axios
- **Icons**: Lucide React

### Backend
- **Core PHP**: PHP 8.2+
- **Architecture**: Read-only public JSON REST API
- **Database Engine**: PDO MySQL with prepared statements

### Database
- **Engine**: MySQL 8.0+ (`utf8mb4_unicode_ci`)
- **Database Name**: `ab_supermarket`
- **Tables**:
  1. `website_settings`: Public store display settings (`business_name`, `owner_name`, `address`, `phone`, `whatsapp`, `email`, `opening_hours`, `google_maps_url`).
  2. `departments`: 22 active supermarket product categories, descriptions, tags, groups, and image URLs.

---

## 3. REST API Endpoints (Public Display Only)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service health status check |
| `GET` | `/api/settings/public` | Public business display details |
| `GET` | `/api/departments` | List active supermarket departments from MySQL |
| `GET` | `/api/departments/{id}` | Retrieve a single active department |

---

## 4. Database Setup & Cleanup Migration

- Fresh setup (tables + seed data):
  ```powershell
  php backend/scripts/migrate.php
  ```
- Safe cleanup migration (removes legacy Admin and Customer Inquiry tables if upgrading an older database):
  - [cleanup_admin_and_inquiries.sql](database/cleanup_admin_and_inquiries.sql)

---

## 5. How to Run

### Option A: 1-Click Launch
```bat
START_ALL.bat
```

### Option B: Manual Command Line

1. **Backend**:
   ```powershell
   cd "e:\AB super market\backend\public"
   php -S 127.0.0.1:8000
   ```
2. **Frontend**:
   ```powershell
   cd "e:\AB super market\frontend"
   npm run dev
   ```

- **Public Landing Page**: `http://localhost:5173/`
- **Backend Health API**: `http://127.0.0.1:8000/api/health`
