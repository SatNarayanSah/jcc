# 🎓 Nepal College Management System (CMS)
## Complete System Documentation — All Roles, Pages, Features & Workflows

> **Designed for:** Nepali Colleges affiliated with TU, PU, KU, PBU, NEB/+2 level  
> **Grading Support:** TU (Annual & Semester), KU, PU, NEB 4.0 GPA scale  
> **Payment Integration:** eSewa, Khalti, ConnectIPS  
> **Calendar Support:** Bikram Sambat (BS) + Gregorian (AD)

---

## 📋 TABLE OF CONTENTS

1. [System Overview](#system-overview)
2. [User Roles & Permissions](#user-roles--permissions)
3. [Module Architecture](#module-architecture)
4. [Role-Based Dashboards](#role-based-dashboards)
5. [Module 1 — Admin Panel](#module-1--admin-panel)
6. [Module 2 — Admission Management](#module-2--admission-management)
7. [Module 3 — Student Management](#module-3--student-management)
8. [Module 4 — Academic Management](#module-4--academic-management)
9. [Module 5 — Attendance Management](#module-5--attendance-management)
10. [Module 6 — Examination & Grading](#module-6--examination--grading)
11. [Module 7 — Fee & Accounts Management](#module-7--fee--accounts-management)
12. [Module 8 — Library Management](#module-8--library-management)
13. [Module 9 — Teacher / Staff Management (HRMS)](#module-9--teacher--staff-management-hrms)
14. [Module 10 — Parent Portal](#module-10--parent-portal)
15. [Module 11 — Student Portal](#module-11--student-portal)
16. [Module 12 — Transport Management](#module-12--transport-management)
17. [Module 13 — Hostel Management](#module-13--hostel-management)
18. [Module 14 — Notice & Communication](#module-14--notice--communication)
19. [Module 15 — Inventory & Asset Management](#module-15--inventory--asset-management)
20. [Module 16 — Reports & Analytics](#module-16--reports--analytics)
21. [Module 17 — Settings & Configuration](#module-17--settings--configuration)
22. [Complete System Workflows](#complete-system-workflows)
23. [Nepal-Specific Integrations](#nepal-specific-integrations)
24. [Technology Stack Recommendation](#technology-stack-recommendation)

---

## System Overview

The **Nepal College Management System (CMS)** is a comprehensive, cloud-based ERP platform designed to digitize and automate the complete lifecycle of a Nepali college — from student inquiry to graduation. It is built to align with Nepal's education framework including TU, PU, KU, NEB regulations, IRD-certified billing, and Nepal Rastra Bank–approved payment gateways.

### Core Objectives
- Eliminate paper-based records and manual registers
- Provide real-time academic and financial transparency
- Enable seamless communication between admin, teachers, students, and parents
- Comply with Nepal's grading systems (NEB, TU Annual/Semester, KU, PU)
- Support Bikram Sambat (BS) calendar natively
- Integrate with eSewa, Khalti, ConnectIPS for fee payments

### System Scope
| Level | Supported |
|---|---|
| +2 / Higher Secondary (NEB) | ✅ |
| Bachelor's Degree (TU, PU, KU, PBU) | ✅ |
| Master's Degree | ✅ |
| Diploma / CTEVT | ✅ |
| Certificate Level | ✅ |

---

## User Roles & Permissions

The system has **10 distinct user roles**, each with tailored access:

| # | Role | Access Level | Key Responsibilities |
|---|---|---|---|
| 1 | **Super Admin** | Full System | System configuration, all modules |
| 2 | **Admin / Principal** | College-wide | Operations, approvals, reports |
| 3 | **Accountant** | Finance module | Fee collection, payroll, billing |
| 4 | **Librarian** | Library module | Books, issue/return, catalog |
| 5 | **Teacher / Faculty** | Academic | Attendance, marks, assignments |
| 6 | **Class Teacher** | Class-level | Student records, remarks |
| 7 | **Student** | Personal portal | View results, fee, materials |
| 8 | **Parent / Guardian** | Parent portal | Child's progress, fee, notices |
| 9 | **Hostel Warden** | Hostel module | Room allotment, warden duties |
| 10 | **Transport Manager** | Transport module | Routes, vehicles, students |

### Permission Matrix (Key Features)

| Feature | Super Admin | Admin | Accountant | Librarian | Teacher | Student | Parent |
|---|---|---|---|---|---|---|---|
| Create/Delete Users | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| View All Students | ✅ | ✅ | ✅ | ✅ | Partial | Self | Child |
| Manage Fees | ✅ | ✅ | ✅ | ❌ | ❌ | View | View |
| Enter Marks | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Issue Books | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| Mark Attendance | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Generate Reports | ✅ | ✅ | Financial | Library | Academic | Self | Child |
| System Settings | ✅ | Partial | ❌ | ❌ | ❌ | ❌ | ❌ |

---

## Module Architecture

```
NEPAL COLLEGE MANAGEMENT SYSTEM
│
├── 🔐 Authentication & Security
│   ├── Login (Role-based)
│   ├── 2FA / OTP Verification
│   └── Session Management
│
├── 👑 Admin Core
│   ├── Dashboard
│   ├── User Management
│   └── College Settings
│
├── 📚 Academic Wing
│   ├── Admission Management
│   ├── Student Management
│   ├── Academic Setup (Programs, Courses, Timetable)
│   ├── Attendance
│   └── Examination & Grading
│
├── 💰 Finance Wing
│   ├── Fee Management
│   ├── Accounts & Ledger
│   └── Payroll (Staff)
│
├── 📖 Library
│   ├── Catalog Management
│   ├── Issue & Return
│   └── Fine Management
│
├── 👥 HR Wing
│   ├── Teacher/Staff Management
│   ├── Leave Management
│   └── Payroll
│
├── 🏠 Support Services
│   ├── Hostel Management
│   ├── Transport Management
│   └── Inventory & Assets
│
├── 📢 Communication
│   ├── Notice Board
│   ├── SMS/Email Gateway
│   └── Internal Messaging
│
└── 📊 Reports & Analytics
    ├── Academic Reports
    ├── Financial Reports
    └── Custom Reports
```

---

## Role-Based Dashboards

### 1. Super Admin / Admin Dashboard

**URL:** `/admin/dashboard`

**Dashboard Widgets (KPI Cards):**
- Total Students Enrolled (this academic year)
- Total Active Teachers/Staff
- Today's Attendance Rate (%)
- Fee Collection This Month (NPR)
- Pending Fee Defaulters Count
- Library Books Issued Today
- Upcoming Exam Schedule
- Recent Notices/Announcements

**Quick Action Buttons:**
- Add New Student
- Collect Fee
- Mark Attendance
- Post Notice
- Generate Report

**Charts & Graphs:**
- Monthly Fee Collection (Bar Chart — BS months)
- Enrollment Trend (Line Chart — year-wise)
- Attendance Overview (Donut Chart — Present/Absent/Leave)
- Program-wise Student Distribution (Pie Chart)
- Exam Result Analysis (Bar — Pass/Fail by subject)

**Sidebar Navigation:**
```
Dashboard
├── Admission
├── Students
├── Academics
│   ├── Programs & Courses
│   ├── Timetable
│   ├── Attendance
│   └── Examinations
├── Fee & Accounts
├── Library
├── Staff / HR
├── Hostel
├── Transport
├── Notice & Communication
├── Inventory
├── Reports
└── Settings
```

---

### 2. Accountant Dashboard

**URL:** `/accountant/dashboard`

**Widgets:**
- Today's Collections (NPR)
- Pending Fee Dues (Total)
- Monthly Revenue (BS month)
- Fee Defaulters List (Alert)
- Payroll Status
- Bank/Cash Balance Summary

**Quick Actions:**
- Collect Fee
- Generate Invoice
- View Ledger
- Process Payroll
- Print Receipt

---

### 3. Librarian Dashboard

**URL:** `/librarian/dashboard`

**Widgets:**
- Total Books in Library
- Books Issued Today
- Overdue Returns (Count)
- Total Fine Collected
- New Books Added This Month

**Quick Actions:**
- Issue Book
- Return Book
- Add New Book
- Check Member

---

### 4. Teacher Dashboard

**URL:** `/teacher/dashboard`

**Widgets:**
- My Assigned Classes Today
- Pending Attendance (Alert)
- Pending Marks Entry
- Upcoming Exams I'm Invigilating
- My Leave Balance
- Student Count per Class

**Quick Actions:**
- Mark Attendance
- Enter Marks
- Upload Assignment/Material
- View Timetable
- Apply for Leave

---

### 5. Student Dashboard

**URL:** `/student/dashboard`

**Widgets:**
- My Attendance % (Current Month)
- Pending Fee Amount
- Recent Marks/GPA
- Library Books Issued
- Upcoming Exams
- Pending Assignments

**Quick Actions:**
- View Results
- Pay Fee Online (eSewa/Khalti)
- Download Admit Card
- View Timetable
- Access Study Materials

---

### 6. Parent Dashboard

**URL:** `/parent/dashboard`

**Widgets:**
- Child's Attendance (Month)
- Fee Due Amount
- Recent Exam Results
- Notices from College
- Child's Library Status

**Quick Actions:**
- Pay Fee Online
- View Child's Result
- Contact Teacher
- Download Report Card

---

## Module 1 — Admin Panel

### 1.1 User Management

**Page:** `/admin/users`

**Features:**
- Create, edit, deactivate user accounts
- Assign roles (Super Admin, Admin, Accountant, Librarian, Teacher, Student, Parent, Hostel Warden, Transport Manager)
- Bulk user creation via CSV import
- Reset password / send welcome email/SMS
- Two-Factor Authentication (2FA) toggle per user
- Login history & audit log
- Profile photo upload

**Fields for User Creation:**
- Full Name (Nepali & English)
- Role
- Email Address
- Mobile Number
- Username (auto-generated or custom)
- Department/Class Assignment
- Active/Inactive Status

---

### 1.2 College Profile Settings

**Page:** `/admin/settings/college`

**Features:**
- College Name (English & Nepali)
- College Logo Upload
- Affiliation (TU / PU / KU / NEB / CTEVT / PBU)
- College Registration Number
- Campus/Branch Management (multi-campus support)
- Address (Province, District, Municipality, Ward)
- Contact Numbers, Email
- Website URL
- Principal/Management details
- Academic Calendar Setup (BS Year)
- Working Days Configuration (Sun–Fri, BS calendar)
- Shift Management (Morning / Day / Evening)

---

### 1.3 Academic Year & Session Management

**Page:** `/admin/settings/academic-year`

**Features:**
- Create Academic Year (e.g., 2081–2082 BS)
- Set Session Start/End Dates (BS)
- Define Semesters (for semester-based programs)
- Define Annual Terms (for annual programs)
- Set Exam Periods
- Mark Holidays (National Holidays, Dashain, Tihar, Holi, etc.)
- Academic Calendar View (Monthly BS calendar)
- Year Promotion/Rollover
- Bulk student semester/year promotion

---

### 1.4 Program & Department Setup

**Page:** `/admin/settings/programs`

**Features:**
- Add Faculty/Department (Science, Management, Humanities, Law, Engineering, IT, etc.)
- Add Programs (BBS, BCA, BIM, BSc CSIT, BA, B.Ed., LLB, BHM, etc.)
- Program-level settings:
  - Annual or Semester system
  - Duration (years/semesters)
  - Total credit hours
  - Grading system (TU/PU/KU/NEB)
  - Affiliated university
- Subject/Course Master
  - Subject Code, Name
  - Credit Hours (Theory + Practical)
  - Full Marks, Pass Marks
  - Internal vs External weightage (e.g., 40/60 for PU, 20/80 for TU)

---

## Module 2 — Admission Management

### 2.1 Pre-Admission / Inquiry

**Page:** `/admission/inquiry`

**Features:**
- Online Inquiry Form (students fill from web)
- Walk-in Inquiry Entry by staff
- Inquiry fields:
  - Name, DOB (BS/AD), Gender
  - Previous School/College
  - SEE/+2 GPA or marks
  - Desired Program
  - Contact: Phone, Email, Address
  - How did they hear about us?
- Inquiry Status Tracking: New → Contacted → Visited → Applied → Admitted/Rejected
- Bulk SMS/Email follow-up to inquiries
- Inquiry Source Analysis Report

---

### 2.2 Online Application

**Page:** `/admission/apply` (public-facing)

**Features:**
- Program selection
- Personal details (NID/Citizenship for 18+, Birth Certificate)
- Academic history entry
- Document uploads:
  - SLC/SEE Marksheet
  - +2/NEB Marksheet
  - Citizenship / Birth Certificate
  - Migration Certificate
  - Character Certificate
  - Passport-size Photo
- Application fee payment (eSewa / Khalti / Cash)
- Application ID generation
- Application status tracking portal

---

### 2.3 Admission Processing

**Page:** `/admission/applications`

**Features:**
- View all applications (filter by program, status, date)
- Application review & document verification
- Merit list generation (based on GPA/marks)
- Entrance exam scheduling (if applicable)
- Entrance marks entry & merit ranking
- Admission approval / rejection with reason
- Offer letter generation (PDF, printable)
- Admission fee collection
- Auto-generate Student ID (roll number)
- ID Card generation with photo & QR code

---

### 2.4 Enrollment & Registration

**Page:** `/admission/enrollment`

**Features:**
- Convert approved applications to student records
- Class/Section/Batch assignment
- Generate College Registration Number (CRN)
- Parent/Guardian details entry
- Emergency contact details
- Blood group, medical conditions
- Previous academic records
- Scholarship/Freeship assignment at enrollment
- Generate enrollment receipt

**Workflow:**
```
Inquiry → Application → Document Verification → 
Merit List → Entrance Exam (optional) → 
Offer Letter → Fee Payment → Enrollment → 
Student ID Card → Class Assignment
```

---

## Module 3 — Student Management

### 3.1 Student Records

**Page:** `/students`

**Features:**
- Complete student profile with photo
- Search & filter (by name, roll, class, program, year)
- Student profile sections:
  - Personal Information
  - Academic Information (current semester/year, section)
  - Contact & Guardian Details
  - Documents (uploaded scans)
  - Attendance Summary
  - Exam Results / Transcript
  - Fee History
  - Library History
  - Disciplinary Records
  - Activity/Participation Records
- Edit student profile
- Student transfer (between sections/programs)
- Year/Semester promotion (bulk or individual)
- Student status: Active / Inactive / Graduated / Transferred / Expelled
- Alumni management (post-graduation records)

---

### 3.2 Student ID Card

**Page:** `/students/id-cards`

**Features:**
- Generate individual or bulk ID cards
- Template customization (logo, colors, fields)
- Fields: Name, Photo, Roll No., Program, Year, Blood Group, Emergency Contact, QR Code
- QR Code encodes student ID (used for attendance/library)
- Print-ready PDF export
- Validity period (Academic Year)

---

### 3.3 Disciplinary Records

**Page:** `/students/discipline`

**Features:**
- Log disciplinary incidents
- Types: Warning, Suspension, Expulsion, Academic Misconduct
- Date, Description, Action Taken, Staff who reported
- Parent notification on disciplinary action
- Appeal process tracking
- Disciplinary history on student profile

---

### 3.4 Student Promotion & Graduation

**Page:** `/students/promotion`

**Features:**
- Year-end/Semester-end promotion
- Eligibility check (attendance ≥ 80%, fee clearance, exam clearance)
- Bulk promotion with exceptions
- Failed/held-back student marking
- Graduation processing (final year students)
- Transcript generation on graduation
- Alumni record creation

---

## Module 4 — Academic Management

### 4.1 Program & Course Management

**Page:** `/academics/programs`

**Features:**
- Full program catalog
- Course (subject) mapping per program per year/semester
- Elective subject configuration
- Credit hour assignment per course
- Prerequisite course setup
- Syllabus upload per course (PDF)
- Assign teachers to courses/sections

---

### 4.2 Class & Section Management

**Page:** `/academics/classes`

**Features:**
- Create classes and sections (e.g., BBS Year 1 Section A)
- Assign Class Teacher / Section Head
- Student roster per section
- Section capacity limit
- Subject allocation per section
- Transfer students between sections

---

### 4.3 Timetable Management

**Page:** `/academics/timetable`

**Features:**
- Visual timetable builder (drag-and-drop)
- Period configuration (time slots, duration)
- Assign teachers, subjects, rooms per period
- Multi-shift timetable (Morning/Day/Evening)
- Conflict detection (teacher or room double-booking)
- BS weekday configuration (Sun–Fri)
- Export timetable (PDF, printable)
- Student-facing timetable view
- Teacher-facing personal timetable
- Substitute teacher assignment

---

### 4.4 Assignment & Homework

**Page:** `/academics/assignments`

**Features:**
- Teacher creates assignment with deadline
- Attach files (PDF, Word, Image)
- Assign to specific class/section/subject
- Student submission portal
- Track submitted / not submitted
- Mark assignments (internal marks)
- Parent notification of assignments
- Assignment calendar view

---

### 4.5 Study Materials / LMS

**Page:** `/academics/materials`

**Features:**
- Upload lecture notes, slides, videos by teachers
- Organize by subject, unit, topic
- Student download access
- Video lecture embedding (YouTube/upload)
- Announcements per subject
- Discussion forum per subject
- Teacher can lock/unlock materials per date

---

## Module 5 — Attendance Management

### 5.1 Daily Attendance

**Page:** `/attendance/daily`

**Features:**
- Mark attendance per class per period or daily once
- Attendance types: Present (P), Absent (A), Late (L), Leave (Lv)
- Bulk attendance marking (all present → mark absentees)
- QR Code scan attendance (student scans with phone)
- Biometric device integration (fingerprint/RFID)
- Manual override with reason
- Lock attendance after submission
- Edit attendance (with audit log)

---

### 5.2 Attendance Reports

**Page:** `/attendance/reports`

**Features:**
- Student-wise monthly attendance report
- Class-wise attendance summary
- Subject-wise attendance (for semester system)
- Attendance percentage calculation
- Low attendance alerts (below 80% threshold — TU/PU regulation)
- Defaulter list generation (below 75%/80%)
- Send SMS/email alert to parent when attendance is low
- Month-wise attendance calendar (student view)
- Export to PDF/Excel

**Nepal-Specific Rule:**
> Students must maintain **≥ 80% attendance** as per TU and PU regulations to be eligible to sit for exams. The system auto-flags students who fall below this threshold.

---

### 5.3 Leave Management (Students)

**Page:** `/attendance/leave`

**Features:**
- Student applies for leave online
- Attach medical certificate / document
- Class Teacher → Admin approval workflow
- Approved leaves don't count as absent
- Leave history per student
- Medical leave vs. general leave categorization
- Semester withdrawal request (medical grounds — PU policy)

---

## Module 6 — Examination & Grading

### 6.1 Exam Schedule Management

**Page:** `/exams/schedule`

**Features:**
- Create exam events (Internal Assessment, Mid-term, Final/Board Exam)
- Set exam dates (BS calendar)
- Assign subjects, exam rooms, supervisors
- Seating arrangement generation
- Publish exam routine to students/parents
- Exam form fill-up management
- Exam fee collection
- Back/Supplementary exam scheduling

---

### 6.2 Admit Card Generation

**Page:** `/exams/admit-cards`

**Features:**
- Auto-generate admit cards
- Eligibility check (attendance ≥ 80%, fee clearance)
- Block admit card for fee defaulters
- Student photo, roll number, exam center, schedule
- QR code on admit card for verification
- Bulk print or individual download (PDF)
- Student self-download from portal

---

### 6.3 Marks Entry

**Page:** `/exams/marks`

**Features:**
- Subject-wise marks entry by teachers
- Internal marks (Assignments, Practicals, Attendance, Tests)
- External/Board marks entry (after TU/PU result publication)
- Theory and Practical marks separate entry
- Grade auto-calculation based on university system:

**TU Semester System:**
| Marks (%) | Letter Grade | Grade Point |
|---|---|---|
| 90–100 | A+ | 4.0 |
| 85–89 | A | 3.7 |
| 80–84 | A- | 3.3 |
| 75–79 | B+ | 3.0 |
| 70–74 | B | 2.7 |
| 65–69 | B- | 2.3 |
| 60–64 | C+ | 2.0 |
| 55–59 | C | 1.7 |
| 50–54 | C- | 1.3 |
| 45–49 | D+ | 1.0 |
| 40–44 | D | 0.7 |
| Below 40 | NG | 0.0 |

**NEB (+2) Grading:**
| Marks (%) | Letter Grade | Grade Point |
|---|---|---|
| 90–100 | A+ | 4.0 |
| 80–89 | A | 3.6 |
| 70–79 | B+ | 3.2 |
| 60–69 | B | 2.8 |
| 50–59 | C+ | 2.4 |
| 40–49 | C | 2.0 |
| 35–39 | D+ | 1.6 |
| Below 35 | NG | — |

- CGPA calculation (Σ Grade Points × Credit Hours ÷ Total Credit Hours)
- Pass/Fail auto-determination
- Grace marks configuration (if applicable)
- Marks verification workflow (Teacher → HOD → Controller)
- Marks lock after verification

---

### 6.4 Result Processing & Publication

**Page:** `/exams/results`

**Features:**
- Generate result sheets
- Rank list generation (class/program topper)
- Marksheet / Grade Card generation (PDF)
- Digital transcript with college seal and signature area
- Result SMS/Email notification to students and parents
- Result publication on student portal
- Supplementary/Back exam result processing
- Overall grade report (Division/Class — Distinction, First Division, Second Division, Pass)
- Result comparison (semester over semester, year over year)

---

### 6.5 Report Card / Marksheet

**Page:** `/exams/marksheet`

**Features:**
- Customizable marksheet template (with college logo)
- Subject-wise marks, grade, grade points
- Total marks, obtained marks, percentage/GPA
- CGPA display
- Remarks (Pass/Fail/Distinction)
- Class Teacher and Principal signatures
- QR code for verification
- Bulk print for all students
- PDF download

---

## Module 7 — Fee & Accounts Management

### 7.1 Fee Structure Setup

**Page:** `/fees/structure`

**Features:**
- Define fee categories:
  - Admission Fee
  - Tuition Fee (per semester/year/month)
  - Exam Form Fee
  - Exam Fee
  - Library Fee
  - Lab Fee (Science/IT programs)
  - Sports Fee
  - Cultural/Activity Fee
  - Hostel Fee
  - Bus/Transport Fee
  - Stationery / ID Card Fee
  - Development Fee
  - Re-admission Fee
  - Migration/Transfer Certificate Fee
- Program-wise / Year-wise fee structure
- Discount / Scholarship categories:
  - Merit Scholarship (Topper)
  - Need-based Financial Aid
  - Staff Ward Discount
  - Sibling Discount
  - Sports/Cultural Quota Discount
  - Government Scholarship (DLI, PM Scholarship)
- Fine/Late fee configuration (daily/weekly fine)
- Fee installment plan setup

---

### 7.2 Fee Collection

**Page:** `/fees/collect`

**Features:**
- Student fee ledger view (total due, paid, balance)
- Collect payment: Cash / Cheque / eSewa / Khalti / ConnectIPS / Bank Transfer
- Generate official receipt (IRD-compliant bill/VAT if applicable)
- Receipt numbering (fiscal year BS)
- Partial payment recording
- Bulk fee status view (class-wise)
- Fee defaulter list with aging (overdue by 30/60/90 days)
- Fee reminder SMS/Email
- Waiver/Write-off with admin approval
- Fee receipt reprint

---

### 7.3 Online Fee Payment

**Page:** `/fees/pay-online` (Student/Parent portal)

**Features:**
- Student/parent logs in and sees pending fees
- Select fee heads to pay
- Redirect to eSewa / Khalti / ConnectIPS payment gateway
- Auto-verification of payment (webhook callback)
- Receipt auto-generated on success
- Payment failure handling & retry
- Transaction history view

---

### 7.4 Accounts / Ledger

**Page:** `/accounts/ledger`

**Features:**
- Income & Expense tracking
- Chart of Accounts (customizable)
- Daily Cash Book
- Bank Reconciliation
- Trial Balance
- Profit & Loss Statement
- Balance Sheet
- Fiscal Year (BS): Shrawan to Ashadh
- Expense categories: Salaries, Utilities, Maintenance, Events, Stationery, etc.
- Cheque book management
- Petty cash management
- Journal entry
- Voucher management (Payment, Receipt, Journal, Contra)
- IRD-certified billing module

---

### 7.5 Scholarship Management

**Page:** `/fees/scholarships`

**Features:**
- Scholarship scheme creation
- Eligibility criteria (GPA ≥ X, family income ≤ Y, etc.)
- Application by students
- Review and approval workflow
- Scholarship disbursement recording
- Government scholarship tracking (PM Education Fund, DLI scholarships)
- Scholarship report (who is receiving, amounts)

---

## Module 8 — Library Management

### 8.1 Book Catalog

**Page:** `/library/catalog`

**Features:**
- Add books with details:
  - Title, Author(s), Publisher
  - ISBN, Edition, Year
  - Category / Genre
  - Dewey Decimal Classification
  - Language (Nepali / English)
  - Number of copies
  - Shelf location
  - Accession Number
  - Book cover image
- Search catalog (by title, author, ISBN, subject)
- QR/Barcode generation per book
- Digital resources (e-books, journal links)
- Low stock alerts

---

### 8.2 Book Issue & Return

**Page:** `/library/issue`

**Features:**
- Issue book to: Student / Teacher / Staff
- Scan student ID card (QR/barcode) or manual entry
- Book scan (QR/barcode or manual)
- Due date calculation (configurable loan period: 7/14/30 days)
- Renew book (extend due date)
- Return processing
- Fine calculation on late return (NPR per day)
- Fine collection and receipt
- Issue history per student
- Currently issued books per student

---

### 8.3 Library Reports

**Page:** `/library/reports`

**Features:**
- Most issued books
- Overdue book list (with student contact)
- Fine collection report
- Books by category report
- New additions report
- Library usage statistics
- Member activity report

---

### 8.4 Library Membership

**Page:** `/library/members`

**Features:**
- All enrolled students auto-registered as library members
- Teacher/Staff membership
- Member card generation
- Max books limit per member type
- Suspension of library privileges (fine pending, disciplinary)

---

## Module 9 — Teacher / Staff Management (HRMS)

### 9.1 Staff Records

**Page:** `/staff`

**Features:**
- Complete staff profile:
  - Personal Details (Name, DOB, Nationality, Blood Group)
  - Academic Qualifications (SLC, +2, Bachelor, Master, PhD)
  - Professional Qualifications / Teaching License (Teaching License Nepal)
  - Employment Type: Permanent / Temporary / Part-time / Contract
  - Department / Faculty
  - Designation (Lecturer, Assistant Professor, Professor, HOD, etc.)
  - Joining Date
  - PAN Number (for tax purposes)
  - Bank Account Details (for salary)
  - EPF/CIT Number (Employee Provident Fund / Citizen Investment Trust)
  - Contract end date (for temporary staff)
- Document uploads (Citizenship, Qualifications, Teaching License)
- Staff ID card generation

---

### 9.2 Attendance (Staff)

**Page:** `/staff/attendance`

**Features:**
- Daily attendance marking for all staff
- Biometric device integration
- Late arrival / early departure logging
- Monthly attendance summary
- Attendance-based salary deduction calculation
- Leave deduction from attendance

---

### 9.3 Leave Management (Staff)

**Page:** `/staff/leave`

**Features:**
- Leave types:
  - Annual Leave (AL)
  - Sick Leave (SL)
  - Casual Leave (CL)
  - Maternity/Paternity Leave
  - Unpaid Leave
  - Study Leave
- Leave balance tracking
- Online leave application
- HOD → Admin approval workflow
- Leave calendar (who is on leave today)
- Leave encashment (if applicable)
- Substitute teacher assignment when on leave

---

### 9.4 Payroll Management

**Page:** `/staff/payroll`

**Features:**
- Salary structure setup per employee:
  - Basic Salary
  - House Rent Allowance (HRA)
  - Transport Allowance
  - Medical Allowance
  - Dearness Allowance (DA)
  - Grade Pay
- Deductions:
  - Employee Provident Fund (EPF) — 10% employee
  - CIT (Citizen Investment Trust) — optional
  - Income Tax (as per Nepal Income Tax Act)
  - Loan recovery
  - Leave without pay deduction
- Gross Pay / Net Pay calculation
- Salary slip generation (PDF)
- Bulk payroll processing
- Bank transfer file generation
- Annual payroll summary
- Tax calculation (as per Nepal tax slabs)
- Festival advance management
- Overtime calculation (if applicable)

---

### 9.5 Teacher Performance & Workload

**Page:** `/staff/performance`

**Features:**
- Teaching hours per week (scheduled vs. actual)
- Class completion tracking
- Assignment review completion rate
- Student feedback on teachers (end-of-semester)
- Annual performance review records
- Increment recommendation workflow

---

## Module 10 — Parent Portal

### 10.1 Parent Login & Dashboard

**URL:** `/parent/login`

**Features:**
- Secure login with mobile number + OTP
- If multiple children in same college — select child
- Dashboard shows child's summary

### 10.2 Child's Academic Progress

**Page:** `/parent/academics`

**Features:**
- Current semester/year courses
- Internal marks (unit test, assignments)
- Final exam results
- GPA / CGPA tracking (with trend graph)
- Subject-wise performance
- Class rank / position

### 10.3 Child's Attendance

**Page:** `/parent/attendance`

**Features:**
- Monthly attendance calendar (daily P/A/L)
- Attendance percentage with threshold warning
- Receive SMS/app notification on each absence
- Contact class teacher button

### 10.4 Fee Status (Parent)

**Page:** `/parent/fees`

**Features:**
- Pending fee details
- Payment history
- Online payment (eSewa/Khalti)
- Download receipt

### 10.5 Notices & Communication

**Page:** `/parent/notices`

**Features:**
- All college notices (filterable)
- Direct message to class teacher
- Parent meeting schedules
- Event announcements

---

## Module 11 — Student Portal

### 11.1 Student Login

**URL:** `/student/login`

**Features:**
- Login with college roll number + password
- OTP verification option
- Mobile app support (Android/iOS)

### 11.2 My Profile

**Page:** `/student/profile`

**Features:**
- View personal details (name, DOB, program, roll)
- Photo display
- Contact details
- Download admission document
- Change password

### 11.3 My Timetable

**Page:** `/student/timetable`

**Features:**
- Weekly class timetable
- BS/AD date toggle
- Room and teacher displayed per period
- Holiday highlights

### 11.4 My Attendance

**Page:** `/student/attendance`

**Features:**
- Monthly attendance calendar
- Subject-wise attendance (semester system)
- Attendance percentage with bar progress
- Low attendance warning (if below 80%)
- Apply for leave online

### 11.5 My Results

**Page:** `/student/results`

**Features:**
- Semester/year-wise results
- Subject-wise marks, grade, grade point
- GPA/CGPA with semester trend graph
- Download marksheet PDF
- Download admit card
- Back exam status

### 11.6 My Fee

**Page:** `/student/fees`

**Features:**
- Fee summary (total, paid, due)
- Installment schedule
- Pay online (eSewa / Khalti / ConnectIPS)
- Download receipt
- Scholarship details

### 11.7 Library

**Page:** `/student/library`

**Features:**
- Books currently issued to me
- Due dates and renewal option
- Fine amount (if any)
- Search library catalog
- Reserve a book

### 11.8 Assignments

**Page:** `/student/assignments`

**Features:**
- All assignments with deadlines
- Submit assignment online (upload file)
- View submission status (Submitted/Pending/Marked)
- View marks/feedback from teacher
- Assignment calendar

### 11.9 Study Materials

**Page:** `/student/materials`

**Features:**
- Course-wise study materials
- Download lecture notes, slides
- Watch embedded video lectures
- Subject announcements

### 11.10 Notices

**Page:** `/student/notices`

**Features:**
- All official notices
- Exam schedules
- Event announcements
- Urgent SMS notices (received on phone)

---

## Module 12 — Transport Management

### 12.1 Route Management

**Page:** `/transport/routes`

**Features:**
- Create bus routes with stops
- Distance and estimated time per stop
- BS calendar-based route validity
- Map integration for route visualization

### 12.2 Vehicle Management

**Page:** `/transport/vehicles`

**Features:**
- Vehicle registration (Bus No., Model, Capacity)
- Driver details (License No., Contact)
- Vehicle fitness & blue book renewal tracking
- Maintenance log (servicing, repair dates)
- Insurance expiry alerts

### 12.3 Student Transport Assignment

**Page:** `/transport/students`

**Features:**
- Assign students to routes & stops
- Transport fee auto-linked to fee module
- Pick-up and drop point per student
- Change/cancel transport assignment

### 12.4 Transport Attendance

**Page:** `/transport/attendance`

**Features:**
- Driver/conductor marks boarded students
- Daily transport attendance log
- Parent notification on child boarding/alighting (optional GPS integration)

---

## Module 13 — Hostel Management

### 13.1 Room Management

**Page:** `/hostel/rooms`

**Features:**
- Room types: Single, Double, Triple, Dormitory
- Floor/block wise room listing
- Room capacity and current occupancy
- Room amenities (AC, Attached Bath, etc.)
- Room availability status

### 13.2 Student Allotment

**Page:** `/hostel/allotment`

**Features:**
- Hostel admission application
- Room allotment (manual or auto)
- Allotment letter generation
- Bed number assignment
- Check-in / Check-out management
- Hostel fee auto-linked to fee module
- Waiting list management

### 13.3 Hostel Attendance

**Page:** `/hostel/attendance`

**Features:**
- Daily night-in attendance by warden
- Out-pass (leave) management
- Late arrival logging
- Parent notification for absent nights

### 13.4 Hostel Complaints

**Page:** `/hostel/complaints`

**Features:**
- Student logs maintenance complaints (electricity, plumbing, etc.)
- Warden assigns to maintenance staff
- Resolution tracking
- Mess/food complaints

---

## Module 14 — Notice & Communication

### 14.1 Notice Board

**Page:** `/notices`

**Features:**
- Create notices with category (Academic, Exam, Fee, Event, Holiday, General)
- Target audience (All / Specific Program / Class / Role)
- Priority levels (Urgent / Normal / Information)
- Attachment support (PDF, Image)
- Publish date and expiry date
- Push notification to mobile app
- SMS notification (to student/parent phone)
- Email notification
- Notice archive

### 14.2 SMS Gateway

**Page:** `/communication/sms`

**Features:**
- Bulk SMS to all students / parents / staff
- Filter by class, program, role
- Custom SMS templates
- Scheduled SMS delivery
- SMS sending history
- SMS credit balance monitoring
- Integration with Nepal SMS providers (Sparrow SMS, Aakash SMS, Sushilsanchar)
- Transactional SMS (fee due, result published, attendance alert)

### 14.3 Email Communication

**Page:** `/communication/email`

**Features:**
- Bulk email compose
- SMTP integration
- Email templates
- Attachments
- Email log / sent history

### 14.4 Internal Messaging

**Page:** `/messages`

**Features:**
- Direct message between roles (Teacher → Student, Parent → Teacher, etc.)
- Group conversations (class-level)
- Message read receipts
- File sharing in messages
- Message notification on dashboard

### 14.5 Event Management

**Page:** `/events`

**Features:**
- College event creation (Sports Day, Cultural Program, Seminar, Workshop)
- Event calendar (BS calendar view)
- Participant registration
- Event budget tracking
- Photo gallery post-event
- Certificate generation for participants

---

## Module 15 — Inventory & Asset Management

### 15.1 Asset Register

**Page:** `/inventory/assets`

**Features:**
- Record all physical assets:
  - Computers, Projectors, Furniture, Lab Equipment, Books, Vehicles
- Asset details:
  - Asset Code (QR label)
  - Purchase date, Purchase price
  - Supplier details
  - Warranty expiry
  - Location (room/department)
  - Custodian (who is responsible)
- Asset depreciation calculation (straight-line or WDV method)
- Asset lifecycle: Active → Under Repair → Disposed/Written Off
- QR code label printing per asset

### 15.2 Inventory Management

**Page:** `/inventory/stock`

**Features:**
- Stationery, lab consumables, cleaning supplies, etc.
- Stock-in (purchase entry)
- Stock-out (issue to departments)
- Minimum stock level alerts
- Vendor management
- Purchase order generation
- Stock audit / reconciliation

---

## Module 16 — Reports & Analytics

### 16.1 Academic Reports

**Page:** `/reports/academic`

| Report | Description |
|---|---|
| Student Profile Report | Individual student complete details |
| Class List / Roll Book | All students per class with photo |
| Attendance Report (Monthly) | Class-wise monthly attendance sheet |
| Exam Result Sheet | Marks, grades per subject per student |
| Grade Card / Marksheet | Individual printable marksheet (PDF) |
| Transcript | Cumulative academic record |
| Topper List | Rank list per program/class |
| Pass/Fail Analysis | Subject and class-wise pass percentage |
| Attendance Defaulter List | Students below 80% attendance |
| Subject-wise Performance | Average marks per subject |

### 16.2 Financial Reports

**Page:** `/reports/financial`

| Report | Description |
|---|---|
| Daily Fee Collection Report | Date-wise collection summary |
| Monthly Income Statement | Total income by category |
| Fee Defaulter Report | Pending fees with aging |
| Scholarship Report | Scholarship beneficiaries and amounts |
| Payroll Report | Monthly staff salary summary |
| Expense Report | Category-wise expenditure |
| Balance Sheet | Assets vs. Liabilities |
| Trial Balance | Debit/Credit summary |
| Bank Reconciliation | Bank vs. Book balance |
| Fee Collection by Payment Mode | Cash/eSewa/Khalti/Bank breakdown |

### 16.3 Library Reports

**Page:** `/reports/library`

| Report | Description |
|---|---|
| Book Issue/Return Register | Daily issue and return log |
| Overdue Book List | Books not returned by due date |
| Fine Collection Report | Fine received per day/month |
| Book Catalog Report | Complete book inventory |
| Most Borrowed Books | Popularity ranking |
| Member Activity Report | Who borrowed what |

### 16.4 Staff Reports

**Page:** `/reports/staff`

| Report | Description |
|---|---|
| Staff Directory | All staff with contact details |
| Attendance Report | Monthly staff attendance |
| Payroll Summary | Salary disbursement report |
| Leave Utilization | Leave taken vs. balance |
| Teaching Load Report | Hours taught per teacher |

### 16.5 Dashboard Analytics

**Page:** `/reports/analytics`

**Features:**
- Enrollment trend (year-wise)
- Fee collection trend (month-wise BS)
- Attendance heat map
- Program-wise performance comparison
- Student dropout rate
- Gender-wise enrollment breakdown
- District/Province-wise student origin map
- Custom date range filters (BS or AD)
- Export charts as PNG/PDF
- Export data as Excel/CSV

---

## Module 17 — Settings & Configuration

### 17.1 General Settings

**Page:** `/settings/general`

**Features:**
- College name, logo, affiliation
- Default language (Nepali / English / Bilingual)
- Default calendar (BS / AD)
- Time zone (Asia/Kathmandu, UTC+5:45)
- Date format
- Currency (NPR - Nepalese Rupee)
- Working days (Sunday to Friday — Nepal standard)
- Shift timing configuration
- Academic year settings

### 17.2 Notification Settings

**Page:** `/settings/notifications`

**Features:**
- Enable/disable SMS notifications per event type
- Enable/disable email notifications
- Enable/disable push notifications (mobile app)
- SMS gateway configuration (API key)
- SMTP email configuration
- Notification templates (with variable placeholders)
- Notification log

### 17.3 Grading System Configuration

**Page:** `/settings/grading`

**Features:**
- Select grading system per program:
  - TU Annual System
  - TU Semester System
  - NEB (Class 11/12)
  - KU System
  - PU System
  - CTEVT System
  - Custom (institute-defined)
- Grade scale definition
- Pass mark configuration
- CGPA formula selection
- Internal/External weightage setup

### 17.4 Fee Settings

**Page:** `/settings/fees`

**Features:**
- Fine rate configuration (per day late fee)
- Payment gateway credentials (eSewa / Khalti / ConnectIPS merchant ID & secret)
- Receipt numbering format (fiscal year BS prefix)
- Default installment rules
- Refund policy setup

### 17.5 Backup & Security

**Page:** `/settings/security`

**Features:**
- Daily automated database backup
- Manual backup download
- Backup schedule configuration
- Audit log viewer (who did what, when)
- IP whitelist for admin access
- Password policy (minimum length, complexity)
- Session timeout configuration
- Two-factor authentication (2FA) management
- API access tokens (for mobile app / integrations)

---

## Complete System Workflows

### Workflow 1: Student Admission (End-to-End)

```
1. Student visits website → fills Online Inquiry Form
2. Admin/counselor contacts student → updates inquiry status
3. Student fills Online Application Form → uploads documents → pays application fee
4. Admin reviews application → verifies documents
5. Merit list generated OR entrance exam conducted
6. Eligible students get Offer Letter (PDF notification + SMS)
7. Student pays admission fee (online/cash)
8. Admin completes enrollment → creates student profile
9. System auto-assigns Roll Number and CRN
10. Student ID card generated with QR code
11. Student assigned to class/section
12. Fee structure auto-applied to student account
13. Student and parent receive login credentials via SMS/Email
14. Student accesses portal → sees timetable, schedule, notices
```

---

### Workflow 2: Exam Processing (Semester System — TU/PU)

```
1. Admin creates Exam Event (e.g., "First Semester Final Exam 2081")
2. Exam schedule (routine) published (date, subject, time, venue)
3. System checks eligibility:
   → Attendance ≥ 80% per subject
   → Fee clearance (no pending dues)
   → Exam form fill-up within deadline
4. Eligible students fill exam form (online) + pay exam fee
5. Admit cards auto-generated and published to student portal
6. Teachers/Invigilators assigned to rooms
7. Seating arrangement generated
8. Internal marks entered by teachers before exam
9. Exam conducted
10. Answer sheets sent to exam office (TU Dean's Office / PU Controller)
11. External marks entered when received from university
12. System calculates:
    → Total Marks (Internal + External)
    → Grade Point per subject
    → CGPA (Σ GP × Credit Hours ÷ Total Credit Hours)
    → Pass/Fail determination (minimum pass: D grade / 40% for TU, 50% for KU)
13. Results verified: Teacher → HOD → Controller → Principal
14. Results published on student portal + SMS notification to students and parents
15. Marksheets/Grade Cards printed and distributed
16. Back/Supplementary exam scheduling for failed students
```

---

### Workflow 3: Fee Collection (Cash + Online)

```
CASH PAYMENT:
1. Student/Parent visits accounts office
2. Accountant searches student by name/roll
3. System shows pending fee heads and amounts
4. Accountant selects fee heads to collect
5. Enters payment (cash/cheque/bank)
6. Receipt generated (IRD-compliant, with BS date)
7. Student account updated; balance reduced
8. SMS receipt notification to student/parent

ONLINE PAYMENT (eSewa/Khalti):
1. Student/Parent logs in to portal
2. Navigates to "Pay Fee"
3. Selects fee heads
4. Clicks "Pay with eSewa" or "Pay with Khalti"
5. Redirected to payment gateway
6. Completes payment with mobile number + MPIN
7. Payment gateway sends success webhook to CMS
8. CMS auto-updates fee record
9. Receipt generated and visible on portal
10. SMS confirmation sent
```

---

### Workflow 4: Attendance → Alert → Exam Eligibility

```
1. Teacher marks attendance daily (via portal/app or biometric device)
2. System auto-calculates running attendance % for each student
3. When student falls below 85% → Yellow Alert sent to student + parent via SMS
4. When student falls below 80% → Red Alert sent + Class Teacher notified
5. At exam time → System checks each student:
   → Below 80% → Blocked from exam form fill-up
   → Admin can grant exception with written approval
6. Attendance report generated for exam eligibility submission to university
```

---

### Workflow 5: Library Issue & Fine

```
1. Student visits library with ID card
2. Librarian scans student QR code → student record loads
3. Student requests book → Librarian scans book QR code
4. System checks:
   → Student eligible? (active, no max books exceeded, no overdue)
   → Book available?
5. Book issued → due date set (e.g., 14 days)
6. SMS reminder sent 2 days before due date
7. If not returned → Fine starts accruing (NPR X per day)
8. Return: Librarian scans book → calculates fine → collects fine
9. Fine receipt generated
10. Book marked as available
```

---

### Workflow 6: Staff Payroll Processing

```
1. Monthly attendance data finalized
2. Payroll officer opens payroll module (month: Bhadra 2081)
3. System loads all active staff:
   → Basic + allowances calculated
   → Leave Without Pay deductions applied
   → EPF: 10% employee + 10% employer calculated
   → Income Tax calculated per Nepal tax slabs
4. Payroll reviewed and verified by accountant
5. Approved by admin/principal
6. Bank transfer file generated (for bank batch processing)
7. Salary slips generated (PDF) for each employee
8. Salary slips emailed / available on staff portal
9. EPF deposit challan generated for Social Security Fund (SSF)
10. Payroll records saved for annual tax report (Form 29 TDS)
```

---

## Nepal-Specific Integrations

### Payment Gateways
| Gateway | Type | Usage |
|---|---|---|
| **eSewa** | Digital Wallet | Fee payment by students/parents |
| **Khalti** | Digital Wallet | Fee payment |
| **ConnectIPS** | Bank Transfer | Fee payment |
| **CG Pay** | POS/QR | Counter payment |

### SMS Gateways
| Provider | Features |
|---|---|
| **Sparrow SMS** | Bulk SMS, Transactional, Nepal operators |
| **Aakash SMS** | Bulk SMS |
| **Sushilsanchar** | Bulk SMS, promotional |

### Biometric / Attendance Hardware
- Fingerprint scanners (ZKTeco, Suprema)
- RFID card readers
- QR code scanners (mobile camera-based)

### Calendar
- **Bikram Sambat (BS)** — primary calendar for Nepal
- **Gregorian (AD)** — secondary, for international documents
- Nepali national holidays auto-imported

### Tax Compliance
- **IRD (Inland Revenue Department)** — certified billing/invoicing
- **Income Tax (IRDO)** — staff TDS (Tax Deducted at Source), Form 29
- **VAT** — if applicable (15% on goods/services above threshold)
- **EPF/SSF** — Employee Provident Fund / Social Security Fund

### University Affiliation
- TU roll number format support
- PU exam form integration
- NEB grade import (for admission merit lists)
- Mark verification linkage with Dean's office workflows

### Scholarship Programs
- **Prime Minister Education Fund (PMEF)**
- **DLI (District Level Initiative) Scholarship**
- **President Education Fund**
- **Local Government Scholarships (Ward, Municipality)**
- **NGO/INGO Scholarships** (custom entry)

---

## Technology Stack Recommendation

### Frontend
- **Framework:** React.js (Next.js for SSR) or Vue.js
- **UI Library:** Ant Design / Tailwind CSS
- **Charts:** Recharts / ApexCharts
- **Mobile App:** React Native (Android + iOS)
- **Language Toggle:** Nepali (Devanagari) + English

### Backend
- **Framework:** Node.js (Express/NestJS) or Laravel (PHP) or Django (Python)
- **Database:** PostgreSQL or MySQL (with Nepali character/Unicode support)
- **Cache:** Redis
- **Job Queue:** Bull (for SMS, email batch jobs)
- **File Storage:** AWS S3 or local MinIO (for document uploads)
- **PDF Generation:** Puppeteer or wkhtmltopdf (for marksheets, receipts)

### Infrastructure
- **Hosting:** Cloud (AWS/Azure/GCP) or Nepal-based (WorldLink Cloud, Vianet Cloud)
- **SSL:** Let's Encrypt / Paid SSL
- **CDN:** Cloudflare
- **Backup:** Daily automated backup to cloud storage
- **Uptime:** 99.9% SLA recommended

### Security
- Role-Based Access Control (RBAC)
- JWT + Refresh Token authentication
- HTTPS everywhere
- SQL injection prevention (ORM)
- XSS / CSRF protection
- Data encryption at rest and in transit
- Audit logs for all critical actions
- GDPR-aligned data privacy (even for Nepal — best practice)

### Mobile App (Optional Phase 2)
- Android (Play Store)
- iOS (App Store)
- Features: Attendance view, Result, Notices, Fee pay, Timetable
- Push notifications (Firebase Cloud Messaging)
- Biometric login (fingerprint)

---

## Summary: Total Pages & Modules

| Module | # of Pages |
|---|---|
| Authentication & Dashboard | 8 |
| Admin Panel & Settings | 12 |
| Admission Management | 5 |
| Student Management | 6 |
| Academic Management | 6 |
| Attendance Management | 4 |
| Examination & Grading | 6 |
| Fee & Accounts | 6 |
| Library Management | 5 |
| Teacher/Staff (HRMS) | 6 |
| Parent Portal | 5 |
| Student Portal | 10 |
| Transport Management | 4 |
| Hostel Management | 4 |
| Notice & Communication | 5 |
| Inventory & Assets | 2 |
| Reports & Analytics | 5 |
| **TOTAL** | **~99 Pages** |

---

*This document serves as the complete blueprint for Nepal College Management System. Each module is designed with Nepal's educational regulations, calendar system, payment ecosystem, and university affiliation requirements in mind.*

*Version: 1.0 | Prepared: 2081 BS / 2024 AD | Language: English*
