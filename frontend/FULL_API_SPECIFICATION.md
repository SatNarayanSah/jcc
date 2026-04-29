# 🚀 Exhaustive Backend API Specification - Janakpur Community College

This document provides the complete mapping of all endpoints required for a full-scale ERP system. It uses **Node.js, PostgreSQL, and TypeORM**.

---

## 🏛️ 1. Authentication & Security (Auth Module)
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/login` | Returns JWT and User metadata | Public |
| `POST` | `/auth/refresh` | Refreshes expired JWT | Public |
| `POST` | `/auth/forgot-password` | Sends OTP/Reset link to email/SMS | Public |
| `POST` | `/auth/reset-password` | Resets password using OTP/Token | Public |
| `POST` | `/auth/verify-otp` | Verifies mobile OTP for 2FA | Public |
| `GET` | `/auth/me` | Returns current logged-in user profile | Auth |

---

## 👥 2. User Management (Strict Hierarchy)
**Mandate:** Super Admin creates Admins. Admins create everyone else.

| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/users/admin` | Create a new **Admin** account | **Super Admin** |
| `POST` | `/users/staff` | Create Teacher, Accountant, Librarian, etc. | **Admin** |
| `POST` | `/users/student-parent` | Create Student + linked Parent account | **Admin** |
| `GET` | `/users` | List all users (with role/status filters) | Admin+ |
| `GET` | `/users/:id` | Get detailed user profile & login history | Admin+ |
| `PATCH` | `/users/:id/status` | Deactivate/Suspend a user account | Admin+ |
| `PATCH` | `/users/me/profile` | Update own contact info/photo | Auth |

---

## 🏫 3. College & Academic Setup
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `PATCH` | `/settings/college` | Update College name, logo, affiliation | Admin |
| `POST` | `/settings/academic-years` | Create BS Year (e.g., 2081-2082) | Admin |
| `POST` | `/settings/programs` | Create Programs (BIT, BSW, B.Sc Ag) | Admin |
| `POST` | `/settings/courses` | Create Subjects and link to Programs | Admin |
| `POST` | `/settings/shifts` | Define Morning/Day/Evening shifts | Admin |
| `GET` | `/settings/calendar` | Get BS Calendar with holidays | Public |

---

## 📝 4. Admission Management
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/admission/inquiry` | Submit a new lead/inquiry | Public |
| `GET` | `/admission/inquiries` | List and filter inquiries by status | Admin |
| `POST` | `/admission/apply` | Full student application with doc uploads | Public |
| `GET` | `/admission/applications` | Review all pending applications | Admin |
| `PATCH` | `/admission/applications/:id` | Update status (Verify/Reject/Shortlist) | Admin |
| `POST` | `/admission/entrance-marks` | Enter marks for entrance exams | Admin |
| `POST` | `/admission/enroll/:appId` | Convert application to Student Profile | Admin |

---

## 🎓 5. Student Management
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `GET` | `/students` | Search students by Roll/Name/Class | Staff+ |
| `GET` | `/students/:id/full` | Get profile, fees, attendance, library history | Staff+ |
| `GET` | `/students/id-card/:id` | Generate PDF ID card with QR code | Admin |
| `POST` | `/students/discipline` | Log warning/incident against a student | Admin/Teacher |
| `POST` | `/students/promote` | Bulk promote students to next semester | Admin |

---

## 📅 6. Attendance Management
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/attendance/mark-daily` | Bulk mark class attendance | Teacher/Admin |
| `POST` | `/attendance/mark-subject` | Subject-wise attendance (Semester) | Teacher/Admin |
| `GET` | `/attendance/student/:id` | Monthly view for students/parents | Student/Parent |
| `GET` | `/attendance/report/low` | List students below 80% threshold | Admin |
| `POST` | `/attendance/leave-request` | Student applies for leave | Student |
| `PATCH` | `/attendance/leave-approve` | Approve/Reject leave request | Teacher/Admin |

---

## 📖 7. Academic Operations (LMS/Timetable)
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/academics/timetable` | Create/Update weekly class schedule | Admin |
| `GET` | `/academics/timetable/:classId` | Get timetable for specific class | Auth |
| `POST` | `/academics/assignments` | Teacher uploads homework/assignment | Teacher |
| `POST` | `/academics/submissions` | Student uploads completed work | Student |
| `POST` | `/academics/study-materials` | Upload PDF/Video notes by subject | Teacher |

---

## ✍️ 8. Examination & Grading
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/exams/events` | Create Exam (e.g., Mid-Term 2081) | Admin |
| `POST` | `/exams/schedule` | Define dates for each subject | Admin |
| `GET` | `/exams/admit-card/:id` | Download Admit Card (if fee cleared) | Student |
| `POST` | `/exams/marks-entry` | Bulk entry of marks for a subject | Teacher |
| `GET` | `/exams/result-sheet` | Generate full class result ledger | Admin |
| `GET` | `/exams/marksheet/:id` | Generate individual printable marksheet | Auth |

---

## 💰 9. Fee & Accounts (Finance)
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/finance/fee-structure` | Define fees per program/semester | Admin |
| `GET` | `/finance/student-ledger/:id` | Detailed due/paid history | Accountant+ |
| `POST` | `/finance/collect-cash` | Record manual payment & print receipt | Accountant |
| `POST` | `/finance/pay-online` | Initiate eSewa/Khalti transaction | Student/Parent |
| `POST` | `/finance/verify-payment` | Webhook for digital payment success | Public |
| `GET` | `/finance/defaulters` | List students with outstanding balance | Accountant |
| `POST` | `/finance/expenses` | Record college expenses (Electricity, etc.) | Accountant |

---

## 📚 10. Library Management
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/library/books` | Add new book to catalog (Accession No) | Librarian |
| `GET` | `/library/catalog` | Search books by Title/Author/ISBN | Public |
| `POST` | `/library/issue` | Issue book using QR scan | Librarian |
| `POST` | `/library/return` | Return book & calculate late fine | Librarian |
| `GET` | `/library/member-status/:id` | Check current issued books for user | Librarian |

---

## 👨‍💼 11. HRMS & Payroll
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `GET` | `/hrms/staff` | List all employees (Teaching/Non-Teaching) | Admin |
| `POST` | `/hrms/attendance` | Biometric sync or manual staff attendance | Admin |
| `POST` | `/hrms/payroll-generate` | Generate monthly salary slips | Admin |
| `GET` | `/hrms/salary-slip/:id` | Download individual salary slip | Staff |

---

## 🚌 12. Transport & Hostel
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/transport/routes` | Define bus routes and stops | Transport Mgr |
| `POST` | `/transport/assign` | Link student to route & auto-apply fee | Admin |
| `POST` | `/hostel/rooms` | Create blocks and rooms | Warden |
| `POST` | `/hostel/allot` | Check-in student to room | Warden |

---

## 📢 13. Communication & Notices
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/notices` | Create notice (Web + App Push) | Admin |
| `POST` | `/communication/sms-bulk` | Send SMS via Sparrow/Aakash SMS | Admin |
| `POST` | `/communication/email-bulk` | Send mass emails to parents/students | Admin |

---

## 📦 14. Inventory & Assets
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/inventory/assets` | Register physical assets (Computers, etc.) | Admin |
| `POST` | `/inventory/stock-update` | Update stationery/consumables stock | Admin |

---

## 📊 15. Reports & Analytics
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `GET` | `/reports/enrollment-trend` | Yearly enrollment graphs | Admin |
| `GET` | `/reports/collection-summary` | Daily/Monthly revenue graphs | Admin |
| `GET` | `/reports/result-analysis` | Pass/Fail percentages by faculty | Admin |

---

## 🛠️ Global Technical Standards

### 1. Request/Response Format
- **Charset:** UTF-8 (Must support Devanagari/Nepali characters).
- **Date Format:** ISO 8601 (System converts to BS in Frontend).
- **Errors:** Standardized JSON errors.
  ```json
  { "success": false, "error": "Unauthorized", "message": "Only Super Admin can create Admin accounts" }
  ```

### 2. Implementation Guide (TypeORM)
```typescript
// Example Middleware for Role Verification
export const RolesGuard = (allowedRoles: string[]) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden Access" });
    }
    next();
  };
};
```

### 3. File Uploads
- Use **AWS S3** or **MinIO** for storing Student Photos, Marksheets, and Syllabi.
- Endpoint: `POST /uploads` (Returns secure URL).
