# College Database Schema Model

## Overview

This document describes the relational database schema for a **College Management System**, designed to handle **student admission, enrollment**, and the **Student Portal**.

The schema is built using relational database principles (MySQL / PostgreSQL) and supports the complete student lifecycle — from admission form submission to active student portal access.

---

## Objectives

- Streamline the admission and enrollment process
- Provide secure login for students via Student Portal
- Manage academic records, courses, semesters, and results
- Support future modules like fees, attendance, and notifications

---

## Database Schema

### 1. Core Tables

#### Users Table
Handles authentication for **Admin**, **Students**, **Faculty**, and **Staff**.

- **UserID** (PK)
- Username
- PasswordHash
- Email
- Role 
- IsActive
- CreatedAt, LastLogin

#### Students Table (Main Table)
Stores complete student information and admission details.

**Key Fields:**
- **StudentID** (PK)
- **UserID** (FK) — Links to login credentials
- **AdmissionNumber** (Unique) — e.g., `ADM2026-001`
- Personal Information (FirstName, LastName, DateOfBirth, Gender, Phone, Email, Address, Photo)
- **AdmissionStatus** (`Pending`, `Approved`, `Rejected`, `Enrolled`)
- **AdmissionFormData** (JSON) — Full raw admission form data
- Academic Info: `ProgramID`, `DepartmentID`, `CurrentSemester`, `EnrollmentYear`
- **Status** (`Active`, `Inactive`, `Graduated`, `Withdrawn`, etc.)

#### Departments Table
- DepartmentID (PK)
- DepartmentCode 
- DepartmentName
- HeadOfDepartment

#### Programs Table
Represents academic programs offered by the college (e.g., B.Sc. CS, BBA, MBA).

- ProgramID (PK)
- ProgramCode
- ProgramName
- DepartmentID (FK)
- DurationYears
- TotalSemesters

---

### 2. Academic & Enrollment Tables

#### Semesters Table
- SemesterID (PK)
- SemesterName (e.g., Fall 2026, Spring 2027)
- Year
- StartDate, EndDate
- IsCurrent (Boolean)

#### Courses Table
- CourseID (PK)
- CourseCode (e.g., CS101, ENG201)
- CourseName
- ProgramID (FK)
- DepartmentID (FK)
- Credits
- SemesterLevel

#### StudentEnrollments Table
Links a student to a specific program and semester.

- EnrollmentID (PK)
- StudentID (FK)
- ProgramID (FK)
- SemesterID (FK)
- EnrollmentDate
- Status (`Enrolled`, `Dropped`, `Completed`)

#### StudentCourseRegistrations Table
Records which courses a student has registered for in a semester.

- RegistrationID (PK)
- StudentID (FK)
- CourseID (FK)
- SemesterID (FK)
- Grade
- Marks
- Status

---

## Student Admission to Portal Flow

1. **Admission Form Submission**  
   → Data stored in `Students` table with `AdmissionStatus = 'Pending'`

2. **Admin Approval**  
   → `AdmissionStatus` changed to `'Approved'`

3. **Enrollment by Admin**  
   - Create login entry in `Users` table (Role = `student`)
   - Update `Students` table (`AdmissionStatus = 'Enrolled'`)
   - Insert record into `StudentEnrollments` table

4. **Student Portal Access**  
   Student can now log in using their credentials and access their dashboard.

---

## Key Features Supported

- Student Profile Management
- Admission Tracking
- Course Registration
- Semester-wise Academic Records
- Grade and CGPA Calculation
- Document Management
- Fee Management (can be extended)
- Attendance System (can be extended)

---

## Design Highlights

- **Flexible Admission Form**: Full form data stored in JSON column (`AdmissionFormData`)
- **Separation of Concerns**: `Users` table for authentication, `Students` for profile
- **Scalable**: Easy to add Fees, Attendance, Assignments, and Exam modules
- **Data Integrity**: Proper foreign keys and unique constraints
- **Future Ready**: Supports multiple programs, departments, and semesters

---

## Recommended Tech Stack

- **Database**: MySQL 8.0+ or PostgreSQL 15+
- **Backend**: Laravel, Node.js (Express), Django, or .NET
- **ORM**: Eloquent, Prisma, SQLAlchemy, or Entity Framework
- **Authentication**: JWT or Session-based

---

## Next Steps

- Add **Fees & Payment** module
- Add **Attendance** tracking
- Add **Result Processing & Transcript** generation
- Implement **Notifications** system
- Create **ER Diagram**

---

**File Name**: `College_Database_Schema.md`  
**Version**: 1.0  
**Date**: April 2026

---

You can now copy the entire content above and create a new file named **`College_Database_Schema.md`**.

Would you like me to also create:
- A shorter version?
- A more technical version (with actual SQL CREATE TABLE statements)?
- An ER Diagram in text (Mermaid syntax)?

Just tell me your preference.