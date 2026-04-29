# 🚀 Janakpur Community College - Backend Specification

This document outlines the backend architecture, database schema, and API endpoints for the Janakpur Community College (JCC) Management System.

---

## 🛠️ Technology Stack
- **Runtime:** Node.js
- **Framework:** NestJS (Recommended) or Express.js
- **Database:** PostgreSQL
- **ORM:** TypeORM
- **Authentication:** JWT (JSON Web Tokens) with Passport.js
- **Validation:** class-validator
- **Language:** TypeScript

---

## 🔐 Role-Based Access Control (RBAC)

The system follows a strict hierarchy for account creation as requested:

| Creator Role | Target Roles Allowed to Create |
| :--- | :--- |
| **Super Admin** | `ADMIN` only |
| **Admin** | `ADMIN`, `ACCOUNTANT`, `LIBRARIAN`, `TEACHER`, `STUDENT`, `PARENT`, `WARDEN`, `TRANSPORT_MANAGER` |
| **Others** | None (No account creation privileges) |

---

## 📊 Database Schema (Key Entities)

### 1. User Entity
```typescript
@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  username: string;

  @Column({ select: false }) // Hide password by default
  password: string;

  @Column()
  role: 'SUPER_ADMIN' | 'ADMIN' | 'ACCOUNTANT' | 'LIBRARIAN' | 'TEACHER' | 'STUDENT' | 'PARENT' | 'WARDEN' | 'TRANSPORT_MANAGER';

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
```

### 2. StudentProfile Entity
- Linked to User (Role: STUDENT)
- Fields: Roll Number, Program (BIT/BSW/Ag), Semester, Batch, Guardian Info.

### 3. Academic Entities
- **Program:** id, name, duration, faculty.
- **Subject:** id, name, code, creditHours, programId.
- **Attendance:** id, studentId, subjectId, date, status (P/A/L).

---

## 🌐 API Endpoints Detail

### 🔑 Authentication
- `POST /api/auth/login`: Authenticate user and return JWT.
- `POST /api/auth/logout`: Invalidate session.

### 👥 User Management
- `POST /api/users/admin`: **(Super Admin Only)** Create an Admin user.
- `POST /api/users/staff`: **(Admin Only)** Create Teacher, Librarian, or Accountant.
- `POST /api/users/student`: **(Admin Only)** Create Student & Parent accounts (linked).
- `GET /api/users`: **(Admin/Super Admin)** List all users with filters.
- `PATCH /api/users/:id`: Update user status or roles.

### 🎓 Academic & Admission
- `GET /api/programs`: List available programs (BIT, B.Sc Ag, BSW).
- `POST /api/admission/apply`: **(Public)** Submit online application.
- `GET /api/admission/applications`: **(Admin Only)** Review and approve applications.
- `POST /api/academics/attendance`: **(Teacher/Admin)** Mark student attendance.

### 💰 Finance & Fees
- `POST /api/fees/collect`: **(Accountant/Admin)** Record manual fee payment.
- `POST /api/fees/initiate-payment`: **(Student/Parent)** Create eSewa/Khalti transaction.
- `GET /api/fees/defaulters`: **(Admin/Accountant)** List students with pending dues.

### 📚 Library
- `POST /api/library/issue`: **(Librarian)** Issue book to student.
- `POST /api/library/return`: **(Librarian)** Process book return & calculate fines.

---

## 🚀 Implementation Steps

1. **Database Setup:** Install PostgreSQL and create `jcc_db`.
2. **Project Init:** `npx nest new jcc-backend`.
3. **ORM Config:** Setup `data-source.ts` with TypeORM and Postgres credentials.
4. **Auth Module:** Implement JWT strategy and a `RolesGuard` to enforce the RBAC table above.
5. **Entities:** Generate entities for Users, Students, Staff, and Academics.
6. **Endpoints:** Develop controllers following the Endpoint Detail section.

---

## 🇳🇵 Nepal-Specific Features
- **Calendar:** Support for Bikram Sambat (BS) dates using `ad-bs-converter`.
- **Payments:** Integration hooks for eSewa, Khalti, and ConnectIPS.
- **Grading:** Logic for TU/PU/NEB GPA scales.
