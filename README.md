# ASURA Academy — School Management System

> **Full-stack school management system** built with a static HTML/CSS/JS frontend and a lightweight PHP backend connected to MySQL.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [System Requirements](#system-requirements)
3. [Quick Start](#quick-start)
4. [Credentials](#credentials)
5. [Database Reference](#database-reference)
6. [User Roles & Access](#user-roles--access)
7. [API Endpoints](#api-endpoints)
8. [Frontend Pages](#frontend-pages)
9. [File Structure](#file-structure)
10. [Environment Variables](#environment-variables)
11. [Troubleshooting](#troubleshooting)

---

## Project Overview

ASURA Academy SMS covers:

- **Authentication** — role-based login with bcrypt passwords
- **Students** — enrolment, profiles, class & stream assignment
- **Teachers & Staff** — profiles, departments, subject assignments
- **Attendance** — daily records per student, per class
- **Examinations** — exam types, exams, marks entry, grade tables, report cards
- **Finance** — fee structures, payments (Cash / Mobile Money / Bank), receipts
- **Library** — book catalogue, loan tracking, overdue fines
- **Inventory / Assets** — equipment register, conditions, locations
- **Boarding** — dormitories, rooms, bed allocation
- **Discipline** — incident logging and resolution tracking
- **Notifications** — role-targeted announcements and alerts
- **Audit Logs** — full action trail per user

---

## System Requirements

| Component | Version |
|-----------|---------|
| PHP       | 7.4+ (8.x recommended) |
| MySQL     | 5.7+ or MariaDB 10.3+ |
| Apache    | 2.4+ (XAMPP / WAMP / Laragon) |
| Browser   | Chrome 90+, Firefox 88+, Edge 90+ |

---

## Quick Start

### Option A — XAMPP (recommended for local development)

```bash
# 1. Copy the project into XAMPP's web root
cp -r ASURA_ACADEMY_UPDATED/ C:/xampp/htdocs/asura/
# or on macOS/Linux:
cp -r ASURA_ACADEMY_UPDATED/ /opt/lampp/htdocs/asura/

# 2. Start Apache & MySQL from the XAMPP Control Panel

# 3. Import the database
#    Open http://localhost/phpmyadmin
#    → New → run asura.sql   (or use the MySQL CLI below)
mysql -u root -p < asura.sql

# 4. Configure the backend environment
cp backend/.env.example backend/.env
# Edit backend/.env if your MySQL password differs (default is empty for XAMPP root)

# 5. Open the frontend
http://localhost/asura/
```

### Option B — PHP built-in server (no Apache needed)

```bash
cd ASURA_ACADEMY_UPDATED/backend/public
php -S localhost:8000 index.php
```

Then open `login.html` or any dashboard HTML directly in your browser (or via Live Server on VS Code).

---

## Credentials

> **All demo accounts share the same password:** `Admin1234!`

| Role          | Email                   | Password     | Dashboard URL |
|---------------|-------------------------|--------------|---------------|
| Administrator | admin@asura.ac          | Admin1234!   | `/pages/admin/dashboard.html` |
| Headteacher   | head@asura.ac           | Admin1234!   | `/pages/admin/dashboard.html` |
| DOS           | dos@asura.ac            | Admin1234!   | `/pages/admin/dashboard.html` |
| Teacher       | p.okwonga@asura.ac      | Admin1234!   | `/pages/teacher/dashboard.html` |
| Teacher       | g.birungi@asura.ac      | Admin1234!   | `/pages/teacher/dashboard.html` |
| Bursar        | bursar@asura.ac         | Admin1234!   | `/pages/admin/fees.html` |
| Librarian     | librarian@asura.ac      | Admin1234!   | `/pages/librarian/dashboard.html` |
| Parent        | parent@asura.ac         | Admin1234!   | `/pages/parent/dashboard.html` |
| Student       | student@asura.ac        | Admin1234!   | `/pages/student/dashboard.html` |

> **Security note:** Change all passwords before any production or public deployment. The hash stored in `asura.sql` was generated with `password_hash('Admin1234!', PASSWORD_BCRYPT, ['cost' => 12])`.

---

### Database Credentials (default XAMPP)

| Setting    | Value    |
|------------|----------|
| Host       | 127.0.0.1 |
| Port       | 3306 |
| Database   | asura |
| Username   | root |
| Password   | *(empty by default in XAMPP)* |

To change these, edit `backend/.env`:

```ini
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=asura
DB_USERNAME=root
DB_PASSWORD=
```

---

## Database Reference

### Tables Overview

| Table               | Description |
|---------------------|-------------|
| `roles`             | Named roles (Administrator, Teacher, etc.) |
| `permissions`       | Granular permission names |
| `role_permissions`  | Many-to-many: roles ↔ permissions |
| `users`             | Login accounts for all staff, parents, students |
| `parents`           | Parent / guardian contact records |
| `teachers`          | Teaching and administrative staff |
| `classes`           | School classes (Primary 1 … Senior 6) |
| `streams`           | Class sub-groups (A, B, etc.) |
| `subjects`          | Subjects per class with assigned teacher |
| `timetable`         | Weekly schedule per class/subject/teacher |
| `students`          | Student enrolment records |
| `attendance_records`| Daily attendance per student |
| `exam_types`        | Term 1 / Term 2 / Mock / UNEB etc. |
| `exams`             | Specific exam instances |
| `marks`             | Score per student per subject per exam |
| `grades`            | Grade boundary table (D1–F9) |
| `report_cards`      | End-of-term summaries per student |
| `fee_structures`    | Fee types with amounts |
| `payments`          | Individual payment records |
| `receipts`          | Auto-generated receipt per payment |
| `discipline_cases`  | Incident reports and resolutions |
| `dormitories`       | Boarding houses |
| `rooms`             | Rooms within a dormitory |
| `beds`              | Individual beds with occupancy status |
| `library_books`     | Book catalogue |
| `book_loans`        | Borrowing records with due dates and fines |
| `inventory_assets`  | School assets and equipment register |
| `notifications`     | System-wide and role-targeted messages |
| `audit_logs`        | Full action trail |

### Key Relationships

```
users ──── teachers ──── subjects ──── marks
       |              |           |
       |            classes ── students ── attendance_records
       |              |           |
       |           streams      parents
       |
       └─── students ── payments ── receipts
                    |
                    └─── book_loans ── library_books
                    └─── beds ── rooms ── dormitories
                    └─── discipline_cases
                    └─── marks ── report_cards
```

---

## User Roles & Access

| Role          | Students | Teachers | Finance | Exams | Library | Inventory | Reports | Users |
|---------------|:--------:|:--------:|:-------:|:-----:|:-------:|:---------:|:-------:|:-----:|
| Administrator | ✅ CRUD  | ✅ CRUD  | ✅ CRUD | ✅    | ✅      | ✅        | ✅      | ✅    |
| Headteacher   | ✅ View  | ✅ View  | ✅ View | ✅    | ✅      | ✅        | ✅      | ❌    |
| DOS           | ✅ View  | ✅ View  | ❌      | ✅    | ❌      | ❌        | ✅      | ❌    |
| Teacher       | ✅ View  | ❌       | ❌      | ✅*   | ✅ View | ❌        | ❌      | ❌    |
| Bursar        | ✅ View  | ❌       | ✅ CRUD | ❌    | ❌      | ❌        | ✅*     | ❌    |
| Librarian     | ✅ View  | ❌       | ❌      | ❌    | ✅ CRUD | ❌        | ❌      | ❌    |
| Parent        | Own child| ❌       | Own child| Own child| ❌  | ❌        | ❌      | ❌    |
| Student       | Own only | ❌       | Own only| Own only | ❌  | ❌        | ❌      | ❌    |

*Teacher: marks entry only for assigned subjects. Bursar: financial reports only.*

---

## API Endpoints

**Base URL:** `http://localhost:8000`

All endpoints return JSON. The `Content-Type: application/json` header must be set on POST/PUT requests.

### Auth

| Method | Endpoint           | Body                          | Description |
|--------|--------------------|-------------------------------|-------------|
| POST   | `/api/auth/login`  | `{email, password}`           | Returns user object on success |
| POST   | `/api/auth/logout` | —                             | Clears session |

**Login example:**
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@asura.ac","password":"Admin1234!"}'
```

### Dashboard

| Method | Endpoint        | Description |
|--------|-----------------|-------------|
| GET    | `/api/dashboard`| Returns counts of students, teachers, classes, exams, payments, library_books, inventory_assets, notifications |

### Students

| Method | Endpoint              | Body (POST/PUT)                          | Description |
|--------|-----------------------|------------------------------------------|-------------|
| GET    | `/api/students`       | —                                        | List all students |
| GET    | `/api/students/{id}`  | —                                        | Single student |
| POST   | `/api/students`       | `{first_name, last_name, admission_number, class_id?, stream_id?, parent_id?, status?}` | Create student |
| PUT    | `/api/students/{id}`  | any allowed fields                       | Update student |
| DELETE | `/api/students/{id}`  | —                                        | Delete student |

### Teachers

| Method | Endpoint      | Description |
|--------|---------------|-------------|
| GET    | `/api/teachers` | List all teachers |

### Attendance

| Method | Endpoint          | Description |
|--------|-------------------|-------------|
| GET    | `/api/attendance` | All attendance records with student names |

### Exams

| Method | Endpoint     | Description |
|--------|--------------|-------------|
| GET    | `/api/exams` | All exams with exam type name |

### Finance

| Method | Endpoint    | Description |
|--------|-------------|-------------|
| GET    | `/api/fees` | Returns `{fee_structures: [...], payments: [...]}` |

### Library

| Method | Endpoint        | Description |
|--------|-----------------|-------------|
| GET    | `/api/library`  | All library books |

### Inventory

| Method | Endpoint          | Description |
|--------|-------------------|-------------|
| GET    | `/api/inventory`  | All inventory assets |

### Notifications

| Method | Endpoint              | Description |
|--------|-----------------------|-------------|
| GET    | `/api/notifications`  | All notifications (newest first) |

---

## Frontend Pages

### Public
| Page              | Path |
|-------------------|------|
| Home              | `/index.html` |
| Login             | `/pages/auth/login.html` |
| About             | `/pages/about.html` |
| Admissions        | `/pages/admissions.html` |
| News              | `/pages/news.html` |
| Contact           | `/pages/contact.html` |

### Admin
| Page        | Path |
|-------------|------|
| Dashboard   | `/pages/admin/dashboard.html` |
| Students    | `/pages/admin/students.html` |
| Staff       | `/pages/admin/staff.html` |
| Classes     | `/pages/admin/classes.html` |
| Subjects    | `/pages/admin/subjects.html` |
| Attendance  | `/pages/admin/attendance.html` |
| Exams       | `/pages/admin/exams.html` |
| Fees        | `/pages/admin/fees.html` |
| Library     | `/pages/admin/library.html` |
| Inventory   | `/pages/admin/inventory.html` |
| Reports     | `/pages/admin/reports.html` |

### Teacher
| Page         | Path |
|--------------|------|
| Dashboard    | `/pages/teacher/dashboard.html` |
| Attendance   | `/pages/teacher/attendance.html` |
| Marks Entry  | `/pages/teacher/marks-entry.html` |

### Student
| Page       | Path |
|------------|------|
| Dashboard  | `/pages/student/dashboard.html` |
| Timetable  | `/pages/student/timetable.html` |
| Attendance | `/pages/student/attendance.html` |
| Results    | `/pages/student/results.html` |

### Parent
| Page              | Path |
|-------------------|------|
| Dashboard         | `/pages/parent/dashboard.html` |
| Child Performance | `/pages/parent/child-performance.html` |
| Attendance        | `/pages/parent/attendance.html` |
| Fees              | `/pages/parent/fees.html` |

### Other Roles
| Role      | Dashboard |
|-----------|-----------|
| Librarian | `/pages/librarian/dashboard.html` |
| Support   | `/pages/support/dashboard.html` |

---

## File Structure

```
ASURA_ACADEMY_UPDATED/
├── index.html                    ← Public home page
├── login.html                    ← Legacy login redirect
├── asura.sql                     ← Full database schema + seed data ✅
├── .gitignore
├── assets/
│   ├── css/style.css
│   └── js/
│       ├── api.js                ← All API calls (AsuraStudents, AsuraAuth, etc.)
│       └── scripts.js
├── backend/
│   ├── .env                      ← DB credentials (do not commit)
│   ├── .env.example              ← Template
│   ├── config/database.php
│   ├── public/
│   │   ├── index.php             ← API entry point & router
│   │   └── .htaccess
│   └── app/
│       ├── Database.php          ← PDO singleton
│       ├── Helpers.php
│       ├── Models/
│       │   ├── User.php
│       │   └── Student.php
│       └── Http/
│           └── Controllers/
│               ├── AuthController.php
│               ├── DashboardController.php
│               ├── StudentController.php
│               ├── TeacherController.php
│               ├── AttendanceController.php
│               ├── ExamController.php
│               ├── FinanceController.php
│               ├── LibraryController.php
│               ├── InventoryController.php
│               └── NotificationController.php
├── pages/
│   ├── admin/         ← Admin module pages
│   ├── teacher/       ← Teacher dashboard pages
│   ├── student/       ← Student dashboard pages
│   ├── parent/        ← Parent dashboard pages
│   ├── librarian/     ← Librarian dashboard
│   ├── support/       ← Support staff dashboard
│   └── auth/login.html
└── docs/
    ├── DATABASE_SCHEMA.md
    ├── API_DOCUMENTATION.md
    ├── USER_ROLES.md
    ├── FRONTEND_ARCHITECTURE.md
    ├── BACKEND_ARCHITECTURE.md
    ├── DEPLOYMENT_GUIDE.md
    ├── TESTING_GUIDE.md
    └── CHANGELOG.md
```

---

## Environment Variables

Copy `backend/.env.example` to `backend/.env` and fill in your values:

```ini
APP_NAME=ASURA Academy
APP_ENV=local                # local | production

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=asura
DB_USERNAME=root
DB_PASSWORD=                 # XAMPP default is empty
```

---

## Troubleshooting

**"Cannot reach the server" on login page**
- Ensure the PHP backend is running (`php -S localhost:8000 backend/public/index.php`)
- Check `ASURA_API_BASE` in `assets/js/api.js` matches your server URL

**"Access denied for user 'root'"**
- Open `backend/.env` and set `DB_PASSWORD` to your MySQL root password

**Blank page / 404 on API routes**
- Confirm `backend/public/.htaccess` is being read (enable `mod_rewrite` in XAMPP)
- Or use `php -S` which uses the built-in router directly

**"Invalid credentials" even with correct password**
- The SQL seed uses a bcrypt hash for `Admin1234!`. If you changed the hash manually, regenerate with:
  ```php
  echo password_hash('YourNewPassword', PASSWORD_BCRYPT, ['cost' => 12]);
  ```

**Port conflict on 8000**
- Change the port: `php -S localhost:8080 backend/public/index.php`
- Update `ASURA_API_BASE` in `assets/js/api.js` accordingly

---

## Changelog

| Version | Date       | Changes |
|---------|------------|---------|
| 3.0     | 2026-06-05 | Full multi-table schema; added timetable, discipline, dormitory, boarding, role_permissions; enriched seed data; comprehensive README |
| 2.0     | 2026-06-04 | API connectivity layer; multi-role dashboards |
| 1.0     | 2026-06-01 | Initial static frontend + basic backend scaffold |

---

*ASURA Academy School Management System — built for Ugandan schools.*
