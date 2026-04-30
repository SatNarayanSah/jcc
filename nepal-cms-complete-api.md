# Nepal College Management System (CMS)
## Complete API & Endpoint Documentation — Next.js + PostgreSQL + TypeORM

> **Stack:** Next.js 14 (App Router), PostgreSQL, TypeORM, JWT Auth  
> **Version:** 1.0 | **Calendar:** Bikram Sambat (BS) + Gregorian (AD)  
> **Payment:** eSewa, Khalti, ConnectIPS  
> **University Support:** TU, PU, KU, NEB, CTEVT, PBU

---

## TABLE OF CONTENTS

1. [Project Structure](#1-project-structure)
2. [Database Entities (TypeORM)](#2-database-entities-typeorm)
3. [Authentication Endpoints](#3-authentication-endpoints)
4. [Admin Panel Endpoints](#4-admin-panel-endpoints)
5. [Admission Management Endpoints](#5-admission-management-endpoints)
6. [Student Management Endpoints](#6-student-management-endpoints)
7. [Academic Management Endpoints](#7-academic-management-endpoints)
8. [Attendance Management Endpoints](#8-attendance-management-endpoints)
9. [Examination & Grading Endpoints](#9-examination--grading-endpoints)
10. [Fee & Accounts Endpoints](#10-fee--accounts-endpoints)
11. [Library Management Endpoints](#11-library-management-endpoints)
12. [Staff / HRMS Endpoints](#12-staff--hrms-endpoints)
13. [Parent Portal Endpoints](#13-parent-portal-endpoints)
14. [Student Portal Endpoints](#14-student-portal-endpoints)
15. [Transport Management Endpoints](#15-transport-management-endpoints)
16. [Hostel Management Endpoints](#16-hostel-management-endpoints)
17. [Notice & Communication Endpoints](#17-notice--communication-endpoints)
18. [Inventory & Asset Endpoints](#18-inventory--asset-endpoints)
19. [Reports & Analytics Endpoints](#19-reports--analytics-endpoints)
20. [Settings & Configuration Endpoints](#20-settings--configuration-endpoints)

---

## 1. Project Structure

```
nepal-cms/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── login/route.ts
│   │   │   │   ├── logout/route.ts
│   │   │   │   ├── refresh/route.ts
│   │   │   │   ├── otp/send/route.ts
│   │   │   │   └── otp/verify/route.ts
│   │   │   ├── admin/
│   │   │   │   ├── users/
│   │   │   │   │   ├── route.ts              # GET all, POST create
│   │   │   │   │   └── [id]/route.ts         # GET, PUT, DELETE
│   │   │   │   ├── college/route.ts
│   │   │   │   ├── academic-year/route.ts
│   │   │   │   └── programs/route.ts
│   │   │   ├── admission/
│   │   │   │   ├── inquiry/route.ts
│   │   │   │   ├── applications/route.ts
│   │   │   │   └── enrollment/route.ts
│   │   │   ├── students/
│   │   │   │   ├── route.ts
│   │   │   │   └── [id]/
│   │   │   │       ├── route.ts
│   │   │   │       ├── attendance/route.ts
│   │   │   │       ├── results/route.ts
│   │   │   │       └── fees/route.ts
│   │   │   ├── academics/
│   │   │   │   ├── programs/route.ts
│   │   │   │   ├── courses/route.ts
│   │   │   │   ├── classes/route.ts
│   │   │   │   ├── timetable/route.ts
│   │   │   │   └── assignments/route.ts
│   │   │   ├── attendance/
│   │   │   │   ├── daily/route.ts
│   │   │   │   └── reports/route.ts
│   │   │   ├── exams/
│   │   │   │   ├── schedule/route.ts
│   │   │   │   ├── admit-cards/route.ts
│   │   │   │   ├── marks/route.ts
│   │   │   │   └── results/route.ts
│   │   │   ├── fees/
│   │   │   │   ├── structure/route.ts
│   │   │   │   ├── collect/route.ts
│   │   │   │   ├── online/route.ts
│   │   │   │   └── payment/
│   │   │   │       ├── esewa/callback/route.ts
│   │   │   │       └── khalti/callback/route.ts
│   │   │   ├── library/
│   │   │   │   ├── catalog/route.ts
│   │   │   │   ├── issue/route.ts
│   │   │   │   └── return/route.ts
│   │   │   ├── staff/
│   │   │   │   ├── route.ts
│   │   │   │   ├── attendance/route.ts
│   │   │   │   ├── leave/route.ts
│   │   │   │   └── payroll/route.ts
│   │   │   ├── transport/
│   │   │   │   ├── routes/route.ts
│   │   │   │   └── vehicles/route.ts
│   │   │   ├── hostel/
│   │   │   │   ├── rooms/route.ts
│   │   │   │   └── allotment/route.ts
│   │   │   ├── notices/route.ts
│   │   │   ├── inventory/route.ts
│   │   │   └── reports/route.ts
│   │   └── (pages)/
│   ├── lib/
│   │   ├── db/
│   │   │   ├── data-source.ts          # TypeORM DataSource config
│   │   │   └── migrations/
│   │   ├── auth/
│   │   │   ├── jwt.ts
│   │   │   └── middleware.ts
│   │   ├── utils/
│   │   │   ├── bs-calendar.ts          # Bikram Sambat conversion
│   │   │   ├── grading.ts              # TU/NEB/KU grade calculator
│   │   │   └── pdf-generator.ts
│   │   └── payment/
│   │       ├── esewa.ts
│   │       └── khalti.ts
│   └── entities/                       # TypeORM Entities
│       ├── User.ts
│       ├── Student.ts
│       ├── Staff.ts
│       ├── Program.ts
│       ├── Course.ts
│       ├── Attendance.ts
│       ├── Exam.ts
│       ├── Fee.ts
│       └── ...
├── ormconfig.ts
├── .env
└── package.json
```

### Environment Variables (.env)

```env
# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/nepal_cms
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=password
DATABASE_NAME=nepal_cms

# JWT
JWT_SECRET=your-super-secret-jwt-key-here
JWT_REFRESH_SECRET=your-refresh-secret-here
JWT_EXPIRES_IN=1h
JWT_REFRESH_EXPIRES_IN=7d

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
APP_NAME=Nepal College CMS

# SMS Gateway (Sparrow SMS)
SMS_TOKEN=your-sparrow-sms-token
SMS_FROM=YourCollege

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=noreply@yourcollege.edu.np
SMTP_PASS=your-email-password

# eSewa Payment
ESEWA_MERCHANT_CODE=EPAYTEST
ESEWA_SECRET_KEY=8gBm/:&EnhH.1/q
ESEWA_SUCCESS_URL=http://localhost:3000/payment/esewa/success
ESEWA_FAILURE_URL=http://localhost:3000/payment/esewa/failure

# Khalti Payment
KHALTI_SECRET_KEY=your-khalti-secret-key
KHALTI_PUBLIC_KEY=your-khalti-public-key

# File Storage
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760  # 10MB

# Redis (for sessions/queues)
REDIS_URL=redis://localhost:6379
```

### TypeORM DataSource (src/lib/db/data-source.ts)

```typescript
import { DataSource } from 'typeorm';
import { User } from '@/entities/User';
import { Student } from '@/entities/Student';
import { Staff } from '@/entities/Staff';
import { Program } from '@/entities/Program';
import { Course } from '@/entities/Course';
import { Class } from '@/entities/Class';
import { AcademicYear } from '@/entities/AcademicYear';
import { Attendance } from '@/entities/Attendance';
import { Exam } from '@/entities/Exam';
import { Mark } from '@/entities/Mark';
import { Fee } from '@/entities/Fee';
import { Payment } from '@/entities/Payment';
import { Book } from '@/entities/Book';
import { BookIssue } from '@/entities/BookIssue';
import { Notice } from '@/entities/Notice';
import { Room } from '@/entities/Room';
import { Vehicle } from '@/entities/Vehicle';
import { Asset } from '@/entities/Asset';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432'),
  username: process.env.DATABASE_USERNAME || 'postgres',
  password: process.env.DATABASE_PASSWORD || 'password',
  database: process.env.DATABASE_NAME || 'nepal_cms',
  synchronize: process.env.NODE_ENV === 'development',
  logging: process.env.NODE_ENV === 'development',
  entities: [
    User, Student, Staff, Program, Course, Class, AcademicYear,
    Attendance, Exam, Mark, Fee, Payment, Book, BookIssue,
    Notice, Room, Vehicle, Asset,
  ],
  migrations: ['src/lib/db/migrations/*.ts'],
  subscribers: [],
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});
```

---

## 2. Database Entities (TypeORM)

### 2.1 User Entity

```typescript
// src/entities/User.ts
import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn, OneToOne, OneToMany, BeforeInsert
} from 'typeorm';
import * as bcrypt from 'bcryptjs';

export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  ACCOUNTANT = 'accountant',
  LIBRARIAN = 'librarian',
  TEACHER = 'teacher',
  CLASS_TEACHER = 'class_teacher',
  STUDENT = 'student',
  PARENT = 'parent',
  HOSTEL_WARDEN = 'hostel_warden',
  TRANSPORT_MANAGER = 'transport_manager',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;

  @Column({ nullable: true, unique: true })
  email: string;

  @Column({ nullable: true, unique: true })
  mobile: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.STUDENT,
  })
  role: UserRole;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  twoFactorEnabled: boolean;

  @Column({ nullable: true })
  twoFactorSecret: string;

  @Column({ nullable: true })
  otp: string;

  @Column({ type: 'timestamp', nullable: true })
  otpExpiresAt: Date;

  @Column({ nullable: true })
  refreshToken: string;

  @Column({ nullable: true })
  lastLogin: Date;

  @Column({ nullable: true })
  profilePhoto: string;

  @Column({ type: 'jsonb', nullable: true })
  loginHistory: object[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @BeforeInsert()
  async hashPassword() {
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 12);
    }
  }

  async comparePassword(plainText: string): Promise<boolean> {
    return bcrypt.compare(plainText, this.password);
  }
}
```

### 2.2 Student Entity

```typescript
// src/entities/Student.ts
import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn, ManyToOne, OneToMany, OneToOne, JoinColumn
} from 'typeorm';
import { User } from './User';
import { Program } from './Program';
import { Class } from './Class';

export enum StudentStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  GRADUATED = 'graduated',
  TRANSFERRED = 'transferred',
  EXPELLED = 'expelled',
  SUSPENDED = 'suspended',
}

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
}

@Entity('students')
export class Student {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User)
  @JoinColumn()
  user: User;

  // Personal Information
  @Column()
  fullNameEn: string;

  @Column({ nullable: true })
  fullNameNp: string;

  @Column({ unique: true })
  rollNumber: string;

  @Column({ unique: true })
  collegeRegistrationNumber: string;  // CRN

  @Column({ type: 'date' })
  dobAD: Date;

  @Column({ nullable: true })
  dobBS: string;  // Bikram Sambat date string (e.g., "2058-04-12")

  @Column({ type: 'enum', enum: Gender })
  gender: Gender;

  @Column({ nullable: true })
  bloodGroup: string;

  @Column({ nullable: true })
  citizenshipNumber: string;

  @Column({ nullable: true })
  nationalId: string;

  @Column({ nullable: true })
  photo: string;

  // Address
  @Column({ nullable: true })
  province: string;

  @Column({ nullable: true })
  district: string;

  @Column({ nullable: true })
  municipality: string;

  @Column({ nullable: true })
  ward: string;

  @Column({ nullable: true })
  permanentAddress: string;

  @Column({ nullable: true })
  temporaryAddress: string;

  // Academic
  @ManyToOne(() => Program)
  program: Program;

  @ManyToOne(() => Class, { nullable: true })
  currentClass: Class;

  @Column({ nullable: true })
  currentYear: number;

  @Column({ nullable: true })
  currentSemester: number;

  @Column({ nullable: true })
  batch: string;  // e.g., "2081"

  @Column({ nullable: true })
  admissionDate: string;  // BS date

  @Column({ type: 'enum', enum: StudentStatus, default: StudentStatus.ACTIVE })
  status: StudentStatus;

  // Guardian
  @Column({ nullable: true })
  fatherName: string;

  @Column({ nullable: true })
  motherName: string;

  @Column({ nullable: true })
  guardianName: string;

  @Column({ nullable: true })
  guardianRelation: string;

  @Column({ nullable: true })
  guardianPhone: string;

  @Column({ nullable: true })
  guardianEmail: string;

  @Column({ nullable: true })
  guardianOccupation: string;

  // Emergency Contact
  @Column({ nullable: true })
  emergencyContact: string;

  @Column({ nullable: true })
  emergencyPhone: string;

  // Medical
  @Column({ nullable: true })
  medicalConditions: string;

  // Previous Education
  @Column({ type: 'jsonb', nullable: true })
  previousEducation: {
    level: string;
    school: string;
    board: string;
    gpa: number;
    passingYear: string;
    symbols: string;
  }[];

  // Scholarship
  @Column({ nullable: true })
  scholarshipType: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  scholarshipAmount: number;

  // Documents (file paths)
  @Column({ type: 'jsonb', nullable: true })
  documents: {
    type: string;
    fileName: string;
    filePath: string;
    uploadedAt: Date;
  }[];

  // QR Code
  @Column({ nullable: true })
  qrCode: string;

  @Column({ nullable: true })
  idCardIssuedDate: string;

  @Column({ nullable: true })
  idCardValidUntil: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### 2.3 Staff Entity

```typescript
// src/entities/Staff.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToOne, JoinColumn, ManyToOne } from 'typeorm';
import { User } from './User';

export enum EmploymentType {
  PERMANENT = 'permanent',
  TEMPORARY = 'temporary',
  PART_TIME = 'part_time',
  CONTRACT = 'contract',
}

export enum Designation {
  LECTURER = 'lecturer',
  ASSISTANT_PROFESSOR = 'assistant_professor',
  ASSOCIATE_PROFESSOR = 'associate_professor',
  PROFESSOR = 'professor',
  HOD = 'hod',
  PRINCIPAL = 'principal',
  LIBRARIAN = 'librarian',
  ACCOUNTANT = 'accountant',
  ADMIN_STAFF = 'admin_staff',
  WARDEN = 'warden',
}

@Entity('staff')
export class Staff {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User)
  @JoinColumn()
  user: User;

  @Column()
  fullNameEn: string;

  @Column({ nullable: true })
  fullNameNp: string;

  @Column({ unique: true })
  staffId: string;

  @Column({ type: 'date' })
  dob: Date;

  @Column({ nullable: true })
  dobBS: string;

  @Column({ nullable: true })
  gender: string;

  @Column({ nullable: true })
  bloodGroup: string;

  @Column({ nullable: true })
  citizenshipNumber: string;

  @Column({ nullable: true })
  panNumber: string;   // Tax PAN

  @Column({ nullable: true })
  epfNumber: string;   // Employee Provident Fund

  @Column({ nullable: true })
  citNumber: string;   // Citizen Investment Trust

  @Column({ nullable: true })
  teachingLicenseNumber: string;

  @Column({ nullable: true })
  teachingLicenseExpiry: string;

  @Column({ nullable: true })
  department: string;

  @Column({ type: 'enum', enum: Designation })
  designation: Designation;

  @Column({ type: 'enum', enum: EmploymentType })
  employmentType: EmploymentType;

  @Column({ nullable: true })
  joinDate: string;  // BS date

  @Column({ nullable: true })
  contractEndDate: string;

  // Qualifications
  @Column({ type: 'jsonb', nullable: true })
  qualifications: {
    level: string;
    degree: string;
    university: string;
    passedYear: string;
    percentage: number;
  }[];

  // Bank details
  @Column({ nullable: true })
  bankName: string;

  @Column({ nullable: true })
  bankAccountNumber: string;

  @Column({ nullable: true })
  bankBranch: string;

  // Salary
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  basicSalary: number;

  @Column({ type: 'jsonb', nullable: true })
  allowances: {
    type: string;
    amount: number;
  }[];

  // Address
  @Column({ nullable: true })
  permanentAddress: string;

  @Column({ nullable: true })
  temporaryAddress: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  photo: string;

  @Column({ type: 'jsonb', nullable: true })
  documents: {
    type: string;
    filePath: string;
  }[];

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### 2.4 Program Entity

```typescript
// src/entities/Program.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';

export enum GradingSystem {
  TU_ANNUAL = 'tu_annual',
  TU_SEMESTER = 'tu_semester',
  NEB = 'neb',
  KU = 'ku',
  PU = 'pu',
  CTEVT = 'ctevt',
  CUSTOM = 'custom',
}

export enum ProgramType {
  ANNUAL = 'annual',
  SEMESTER = 'semester',
}

@Entity('programs')
export class Program {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;  // e.g., "BBS", "BCA", "BSc CSIT"

  @Column()
  nameNp: string;

  @Column({ unique: true })
  code: string;  // e.g., "BBS", "BCA"

  @Column({ nullable: true })
  faculty: string;  // Science, Management, Humanities

  @Column({ nullable: true })
  affiliation: string;  // TU, PU, KU, NEB

  @Column({ type: 'enum', enum: GradingSystem })
  gradingSystem: GradingSystem;

  @Column({ type: 'enum', enum: ProgramType })
  programType: ProgramType;

  @Column()
  durationYears: number;

  @Column({ nullable: true })
  totalSemesters: number;

  @Column({ type: 'decimal', precision: 5, scale: 1, nullable: true })
  totalCreditHours: number;

  // Internal/External weightage e.g. { internal: 20, external: 80 }
  @Column({ type: 'jsonb', nullable: true })
  markWeightage: { internal: number; external: number };

  @Column({ nullable: true })
  description: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### 2.5 Course Entity

```typescript
// src/entities/Course.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Program } from './Program';

@Entity('courses')
export class Course {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  code: string;

  @ManyToOne(() => Program)
  program: Program;

  @Column()
  year: number;

  @Column({ nullable: true })
  semester: number;

  @Column({ type: 'decimal', precision: 4, scale: 1, default: 3 })
  creditHours: number;

  @Column({ type: 'decimal', precision: 4, scale: 1, nullable: true })
  theoryCreditHours: number;

  @Column({ type: 'decimal', precision: 4, scale: 1, nullable: true })
  practicalCreditHours: number;

  @Column({ default: 100 })
  fullMarks: number;

  @Column({ default: 40 })
  passMarks: number;

  @Column({ default: 80 })
  theoryFullMarks: number;

  @Column({ default: 20 })
  internalFullMarks: number;

  @Column({ nullable: true })
  syllabusPath: string;  // PDF syllabus file path

  @Column({ nullable: true })
  prerequisiteCourseCode: string;

  @Column({ default: false })
  isElective: boolean;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### 2.6 AcademicYear Entity

```typescript
// src/entities/AcademicYear.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('academic_years')
export class AcademicYear {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  yearBS: string;   // e.g., "2081-82"

  @Column({ unique: true })
  yearAD: string;   // e.g., "2024-25"

  @Column()
  startDateBS: string;

  @Column()
  endDateBS: string;

  @Column({ type: 'date' })
  startDateAD: Date;

  @Column({ type: 'date' })
  endDateAD: Date;

  @Column({ default: false })
  isCurrent: boolean;

  // Holidays (national & college)
  @Column({ type: 'jsonb', default: [] })
  holidays: {
    dateBS: string;
    dateAD: string;
    name: string;
    type: string;   // national, college, public
  }[];

  // Semesters or Terms
  @Column({ type: 'jsonb', nullable: true })
  terms: {
    termNumber: number;
    name: string;
    startDateBS: string;
    endDateBS: string;
    examStartDateBS: string;
    examEndDateBS: string;
  }[];

  @Column({ nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### 2.7 Class Entity

```typescript
// src/entities/Class.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Program } from './Program';
import { AcademicYear } from './AcademicYear';
import { Staff } from './Staff';

@Entity('classes')
export class Class {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Program)
  program: Program;

  @ManyToOne(() => AcademicYear)
  academicYear: AcademicYear;

  @Column()
  year: number;

  @Column({ nullable: true })
  semester: number;

  @Column()
  section: string;  // A, B, C

  @Column({ nullable: true })
  shift: string;    // morning, day, evening

  @Column({ default: 60 })
  capacity: number;

  @ManyToOne(() => Staff, { nullable: true })
  classTeacher: Staff;

  @Column({ nullable: true })
  roomNumber: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### 2.8 Attendance Entity

```typescript
// src/entities/Attendance.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Student } from './Student';
import { Class } from './Class';
import { Course } from './Course';
import { Staff } from './Staff';

export enum AttendanceStatus {
  PRESENT = 'P',
  ABSENT = 'A',
  LATE = 'L',
  LEAVE = 'Lv',
}

@Entity('attendances')
export class Attendance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Student)
  student: Student;

  @ManyToOne(() => Class)
  class: Class;

  @ManyToOne(() => Course, { nullable: true })
  course: Course;  // For subject-wise attendance

  @ManyToOne(() => Staff)
  markedBy: Staff;

  @Column()
  dateBS: string;  // e.g., "2081-05-15"

  @Column({ type: 'date' })
  dateAD: Date;

  @Column({ type: 'enum', enum: AttendanceStatus, default: AttendanceStatus.PRESENT })
  status: AttendanceStatus;

  @Column({ nullable: true })
  reason: string;

  @Column({ nullable: true })
  period: number;  // For period-wise attendance

  @Column({ default: false })
  isLocked: boolean;

  @Column({ nullable: true })
  editedBy: string;

  @Column({ nullable: true })
  editedAt: Date;

  @CreateDateColumn()
  createdAt: Date;
}
```

### 2.9 Exam & Mark Entities

```typescript
// src/entities/Exam.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Program } from './Program';
import { AcademicYear } from './AcademicYear';

export enum ExamType {
  INTERNAL = 'internal',
  MID_TERM = 'mid_term',
  FINAL = 'final',
  BOARD = 'board',
  SUPPLEMENTARY = 'supplementary',
  BACK = 'back',
}

@Entity('exams')
export class Exam {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;  // e.g., "First Semester Final Exam 2081"

  @ManyToOne(() => Program)
  program: Program;

  @ManyToOne(() => AcademicYear)
  academicYear: AcademicYear;

  @Column({ type: 'enum', enum: ExamType })
  examType: ExamType;

  @Column({ nullable: true })
  year: number;

  @Column({ nullable: true })
  semester: number;

  @Column()
  startDateBS: string;

  @Column()
  endDateBS: string;

  @Column({ type: 'date' })
  startDateAD: Date;

  @Column({ type: 'date' })
  endDateAD: Date;

  @Column()
  formFillStartDateBS: string;

  @Column()
  formFillEndDateBS: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  examFee: number;

  @Column({ default: false })
  isPublished: boolean;

  @Column({ default: false })
  resultsPublished: boolean;

  @Column({ nullable: true })
  examSchedule: string;  // JSON of subject-wise schedule

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

// src/entities/Mark.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Student } from './Student';
import { Exam } from './Exam';
import { Course } from './Course';
import { Staff } from './Staff';

export enum MarkStatus {
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  VERIFIED = 'verified',
  LOCKED = 'locked',
}

@Entity('marks')
export class Mark {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Student)
  student: Student;

  @ManyToOne(() => Exam)
  exam: Exam;

  @ManyToOne(() => Course)
  course: Course;

  @ManyToOne(() => Staff, { nullable: true })
  enteredBy: Staff;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  theoryMarks: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  practicalMarks: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  internalMarks: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  externalMarks: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  totalMarks: number;

  @Column({ nullable: true })
  letterGrade: string;   // A+, A, B+, etc.

  @Column({ type: 'decimal', precision: 4, scale: 2, nullable: true })
  gradePoint: number;    // 4.0, 3.7, 3.3, etc.

  @Column({ nullable: true })
  remarks: string;       // Pass, Fail, Absent, Exempted

  @Column({ type: 'enum', enum: MarkStatus, default: MarkStatus.DRAFT })
  status: MarkStatus;

  @Column({ nullable: true })
  verifiedBy: string;

  @Column({ nullable: true })
  verifiedAt: Date;

  @Column({ nullable: true })
  graceMarks: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### 2.10 Fee Entity

```typescript
// src/entities/Fee.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Student } from './Student';
import { Program } from './Program';

export enum FeeCategory {
  ADMISSION = 'admission',
  TUITION = 'tuition',
  EXAM_FORM = 'exam_form',
  EXAM_FEE = 'exam_fee',
  LIBRARY = 'library',
  LAB = 'lab',
  SPORTS = 'sports',
  CULTURAL = 'cultural',
  HOSTEL = 'hostel',
  TRANSPORT = 'transport',
  DEVELOPMENT = 'development',
  ID_CARD = 'id_card',
  STATIONERY = 'stationery',
  MIGRATION = 'migration',
  READMISSION = 'readmission',
  OTHER = 'other',
}

@Entity('fee_structures')
export class FeeStructure {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Program)
  program: Program;

  @Column({ type: 'enum', enum: FeeCategory })
  category: FeeCategory;

  @Column()
  name: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ nullable: true })
  year: number;

  @Column({ nullable: true })
  semester: number;

  @Column({ nullable: true })
  academicYearBS: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

// src/entities/Payment.ts
export enum PaymentMethod {
  CASH = 'cash',
  CHEQUE = 'cheque',
  ESEWA = 'esewa',
  KHALTI = 'khalti',
  CONNECTIPS = 'connectips',
  BANK_TRANSFER = 'bank_transfer',
}

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Student)
  student: Student;

  @Column({ unique: true })
  receiptNumber: string;  // e.g., "2081-82/001"

  @Column({ type: 'jsonb' })
  feeHeads: {
    feeStructureId: string;
    name: string;
    amount: number;
  }[];

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalAmount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  discountAmount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  paidAmount: number;

  @Column({ type: 'enum', enum: PaymentMethod })
  paymentMethod: PaymentMethod;

  @Column({ type: 'enum', enum: PaymentStatus, default: PaymentStatus.PENDING })
  status: PaymentStatus;

  @Column({ nullable: true })
  transactionId: string;  // eSewa/Khalti transaction ID

  @Column({ nullable: true })
  chequeNumber: string;

  @Column({ nullable: true })
  bankName: string;

  @Column()
  paymentDateBS: string;

  @Column({ type: 'date' })
  paymentDateAD: Date;

  @Column({ nullable: true })
  collectedBy: string;  // Staff ID who collected

  @Column({ nullable: true })
  remarks: string;

  @Column({ nullable: true })
  gatewayResponse: string;  // Raw gateway response (JSON)

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### 2.11 Book & Book Issue Entity

```typescript
// src/entities/Book.ts
@Entity('books')
export class Book {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  author: string;

  @Column({ nullable: true })
  publisher: string;

  @Column({ nullable: true, unique: true })
  isbn: string;

  @Column({ nullable: true })
  edition: string;

  @Column({ nullable: true })
  publishedYear: string;

  @Column({ nullable: true })
  category: string;  // Dewey category

  @Column({ nullable: true })
  language: string;  // Nepali, English

  @Column({ default: 1 })
  totalCopies: number;

  @Column({ default: 1 })
  availableCopies: number;

  @Column({ nullable: true })
  shelfLocation: string;

  @Column({ unique: true })
  accessionNumber: string;

  @Column({ nullable: true })
  coverImage: string;

  @Column({ nullable: true })
  qrCode: string;

  @Column({ nullable: true })
  barcode: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

// src/entities/BookIssue.ts
export enum BookIssueStatus {
  ISSUED = 'issued',
  RETURNED = 'returned',
  OVERDUE = 'overdue',
  LOST = 'lost',
}

@Entity('book_issues')
export class BookIssue {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Book)
  book: Book;

  @Column()
  borrowerId: string;  // Student or Staff ID

  @Column()
  borrowerType: string;  // 'student' | 'staff'

  @ManyToOne(() => Staff, { nullable: true })
  issuedBy: Staff;

  @Column()
  issueDateBS: string;

  @Column({ type: 'date' })
  issueDateAD: Date;

  @Column()
  dueDateBS: string;

  @Column({ type: 'date' })
  dueDateAD: Date;

  @Column({ nullable: true })
  returnDateBS: string;

  @Column({ nullable: true, type: 'date' })
  returnDateAD: Date;

  @Column({ type: 'enum', enum: BookIssueStatus, default: BookIssueStatus.ISSUED })
  status: BookIssueStatus;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  fineAmount: number;

  @Column({ default: false })
  finePaid: boolean;

  @Column({ nullable: true })
  remarks: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### 2.12 Notice Entity

```typescript
// src/entities/Notice.ts
export enum NoticeCategory {
  ACADEMIC = 'academic',
  EXAM = 'exam',
  FEE = 'fee',
  EVENT = 'event',
  HOLIDAY = 'holiday',
  GENERAL = 'general',
  URGENT = 'urgent',
}

export enum NoticePriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent',
}

@Entity('notices')
export class Notice {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'enum', enum: NoticeCategory })
  category: NoticeCategory;

  @Column({ type: 'enum', enum: NoticePriority, default: NoticePriority.NORMAL })
  priority: NoticePriority;

  // Target audience
  @Column({ type: 'jsonb', nullable: true })
  targetRoles: string[];  // ['student', 'parent', 'teacher']

  @Column({ type: 'jsonb', nullable: true })
  targetPrograms: string[];  // Program IDs

  @Column({ type: 'jsonb', nullable: true })
  targetClasses: string[];   // Class IDs

  @Column({ nullable: true })
  attachmentPath: string;

  @Column()
  publishDateBS: string;

  @Column({ nullable: true })
  expiryDateBS: string;

  @Column({ default: false })
  sendSMS: boolean;

  @Column({ default: false })
  sendEmail: boolean;

  @Column({ default: false })
  sendPushNotification: boolean;

  @Column({ nullable: true })
  postedBy: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

---

## 3. Authentication Endpoints

### Base Path: `/api/auth`

---

#### `POST /api/auth/login`

Login with username/password. Returns JWT access and refresh tokens.

**Request Body:**
```json
{
  "username": "admin001",
  "password": "SecurePass@123",
  "loginType": "username"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "username": "admin001",
      "role": "admin",
      "email": "admin@college.edu.np",
      "mobile": "9800000000",
      "profilePhoto": "/uploads/photos/admin001.jpg"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 3600,
    "requiresTwoFactor": false
  },
  "message": "Login successful"
}
```

**Implementation (src/app/api/auth/login/route.ts):**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { AppDataSource } from '@/lib/db/data-source';
import { User } from '@/entities/User';
import { generateTokens } from '@/lib/auth/jwt';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json(
        { success: false, message: 'Username and password are required' },
        { status: 400 }
      );
    }

    const dataSource = await AppDataSource.initialize();
    const userRepo = dataSource.getRepository(User);

    const user = await userRepo.findOne({
      where: [
        { username },
        { email: username },
        { mobile: username },
      ]
    });

    if (!user || !user.isActive) {
      return NextResponse.json(
        { success: false, message: 'Invalid credentials or account deactivated' },
        { status: 401 }
      );
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, message: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // If 2FA enabled, return partial token requiring OTP
    if (user.twoFactorEnabled) {
      const tempToken = generateTokens({ userId: user.id, twoFactorPending: true });
      return NextResponse.json({
        success: true,
        data: { requiresTwoFactor: true, tempToken: tempToken.accessToken },
        message: 'OTP required'
      });
    }

    const tokens = generateTokens({ userId: user.id, role: user.role });

    // Update refresh token and last login
    await userRepo.update(user.id, {
      refreshToken: tokens.refreshToken,
      lastLogin: new Date(),
    });

    return NextResponse.json({
      success: true,
      data: {
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
          email: user.email,
          mobile: user.mobile,
          profilePhoto: user.profilePhoto,
        },
        ...tokens,
        expiresIn: 3600,
        requiresTwoFactor: false,
      },
      message: 'Login successful'
    });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

---

#### `POST /api/auth/logout`

Invalidate refresh token.

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{ "success": true, "message": "Logged out successfully" }
```

---

#### `POST /api/auth/refresh`

Get new access token using refresh token.

**Request Body:**
```json
{ "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." }
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 3600
  }
}
```

---

#### `POST /api/auth/otp/send`

Send OTP to mobile number.

**Request Body:**
```json
{
  "mobile": "9800000000",
  "purpose": "login"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "OTP sent to 980****000",
  "data": { "expiresIn": 300 }
}
```

**Implementation:**
```typescript
import { sendSMS } from '@/lib/sms/sparrow';
import { generateOTP } from '@/lib/auth/otp';

export async function POST(request: NextRequest) {
  const { mobile, purpose } = await request.json();

  const otp = generateOTP();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

  const userRepo = AppDataSource.getRepository(User);
  await userRepo.update({ mobile }, { otp, otpExpiresAt: expiresAt });

  await sendSMS({
    to: mobile,
    message: `Your ${process.env.APP_NAME} OTP is: ${otp}. Valid for 5 minutes. Do not share.`
  });

  return NextResponse.json({
    success: true,
    message: `OTP sent to ${mobile.slice(0,3)}****${mobile.slice(-3)}`,
    data: { expiresIn: 300 }
  });
}
```

---

#### `POST /api/auth/otp/verify`

Verify OTP.

**Request Body:**
```json
{
  "mobile": "9800000000",
  "otp": "123456",
  "purpose": "login"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "accessToken": "...",
    "refreshToken": "...",
    "user": { "id": "uuid", "role": "student" }
  }
}
```

---

### Auth Middleware (src/lib/auth/middleware.ts)

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from './jwt';
import { UserRole } from '@/entities/User';

export function withAuth(
  handler: (req: NextRequest, context: any) => Promise<NextResponse>,
  allowedRoles?: UserRole[]
) {
  return async (req: NextRequest, context: any) => {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);

    if (!payload) {
      return NextResponse.json({ success: false, message: 'Invalid or expired token' }, { status: 401 });
    }

    if (allowedRoles && !allowedRoles.includes(payload.role)) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    (req as any).user = payload;
    return handler(req, context);
  };
}

// JWT utilities (src/lib/auth/jwt.ts)
import jwt from 'jsonwebtoken';

export function generateTokens(payload: object) {
  const accessToken = jwt.sign(payload, process.env.JWT_SECRET!, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1h'
  });
  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET!, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d'
  });
  return { accessToken, refreshToken };
}

export function verifyToken(token: string): any {
  try {
    return jwt.verify(token, process.env.JWT_SECRET!);
  } catch {
    return null;
  }
}
```

---

## 4. Admin Panel Endpoints

### Base Path: `/api/admin`

---

### 4.1 User Management

#### `GET /api/admin/users`

List all users with filters and pagination.

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 20) |
| `role` | string | Filter by role |
| `isActive` | boolean | Filter by status |
| `search` | string | Search by name/username/email |

**Response (200):**
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "uuid",
        "username": "teacher001",
        "email": "teacher@college.edu.np",
        "mobile": "9800000001",
        "role": "teacher",
        "isActive": true,
        "lastLogin": "2081-05-15",
        "profilePhoto": "/uploads/photos/teacher001.jpg",
        "createdAt": "2081-01-01"
      }
    ],
    "total": 150,
    "page": 1,
    "limit": 20,
    "totalPages": 8
  }
}
```

**Implementation (src/app/api/admin/users/route.ts):**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { AppDataSource } from '@/lib/db/data-source';
import { User, UserRole } from '@/entities/User';
import { withAuth } from '@/lib/auth/middleware';
import { Like } from 'typeorm';

async function getUsers(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '20');
  const role = searchParams.get('role') as UserRole | null;
  const isActive = searchParams.get('isActive');
  const search = searchParams.get('search');

  const dataSource = await AppDataSource.initialize();
  const userRepo = dataSource.getRepository(User);

  const where: any = {};
  if (role) where.role = role;
  if (isActive !== null) where.isActive = isActive === 'true';
  if (search) {
    where.username = Like(`%${search}%`);
  }

  const [users, total] = await userRepo.findAndCount({
    where,
    select: ['id', 'username', 'email', 'mobile', 'role', 'isActive', 'lastLogin', 'profilePhoto', 'createdAt'],
    skip: (page - 1) * limit,
    take: limit,
    order: { createdAt: 'DESC' }
  });

  return NextResponse.json({
    success: true,
    data: { users, total, page, limit, totalPages: Math.ceil(total / limit) }
  });
}

async function createUser(request: NextRequest) {
  const body = await request.json();
  const { fullName, role, email, mobile, username, password, department } = body;

  const dataSource = await AppDataSource.initialize();
  const userRepo = dataSource.getRepository(User);

  // Check for duplicates
  const existing = await userRepo.findOne({ where: [{ email }, { mobile }, { username }] });
  if (existing) {
    return NextResponse.json({ success: false, message: 'User with this email/mobile/username already exists' }, { status: 400 });
  }

  const user = userRepo.create({ username, password, email, mobile, role });
  await userRepo.save(user);

  // Send welcome SMS/email
  // await sendWelcomeSMS(mobile, username, password);

  return NextResponse.json({ success: true, data: { user }, message: 'User created successfully' }, { status: 201 });
}

export const GET = withAuth(getUsers, [UserRole.SUPER_ADMIN, UserRole.ADMIN]);
export const POST = withAuth(createUser, [UserRole.SUPER_ADMIN, UserRole.ADMIN]);
```

---

#### `GET /api/admin/users/[id]`
#### `PUT /api/admin/users/[id]`
#### `DELETE /api/admin/users/[id]`

**PUT Request Body:**
```json
{
  "email": "newemail@college.edu.np",
  "mobile": "9800000002",
  "isActive": true,
  "role": "teacher",
  "twoFactorEnabled": false
}
```

**Implementation (src/app/api/admin/users/[id]/route.ts):**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { AppDataSource } from '@/lib/db/data-source';
import { User, UserRole } from '@/entities/User';
import { withAuth } from '@/lib/auth/middleware';

async function getUser(request: NextRequest, { params }: { params: { id: string } }) {
  const dataSource = await AppDataSource.initialize();
  const userRepo = dataSource.getRepository(User);
  const user = await userRepo.findOne({ where: { id: params.id } });

  if (!user) {
    return NextResponse.json({ success: false, message: 'User not found' }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: { user } });
}

async function updateUser(request: NextRequest, { params }: { params: { id: string } }) {
  const body = await request.json();
  const dataSource = await AppDataSource.initialize();
  const userRepo = dataSource.getRepository(User);

  const user = await userRepo.findOne({ where: { id: params.id } });
  if (!user) {
    return NextResponse.json({ success: false, message: 'User not found' }, { status: 404 });
  }

  // Don't allow password update through this endpoint
  const { password, ...updateData } = body;
  await userRepo.update(params.id, updateData);

  return NextResponse.json({ success: true, message: 'User updated successfully' });
}

async function deleteUser(request: NextRequest, { params }: { params: { id: string } }) {
  const dataSource = await AppDataSource.initialize();
  const userRepo = dataSource.getRepository(User);

  // Soft delete - just deactivate
  await userRepo.update(params.id, { isActive: false });
  return NextResponse.json({ success: true, message: 'User deactivated successfully' });
}

export const GET = withAuth(getUser, [UserRole.SUPER_ADMIN, UserRole.ADMIN]);
export const PUT = withAuth(updateUser, [UserRole.SUPER_ADMIN, UserRole.ADMIN]);
export const DELETE = withAuth(deleteUser, [UserRole.SUPER_ADMIN]);
```

---

#### `POST /api/admin/users/bulk-import`

Import users from CSV.

**Request:** `multipart/form-data` with CSV file

**Response (200):**
```json
{
  "success": true,
  "data": {
    "imported": 45,
    "failed": 2,
    "errors": [
      { "row": 12, "reason": "Duplicate email: test@test.com" }
    ]
  }
}
```

---

#### `POST /api/admin/users/[id]/reset-password`

Reset user password.

**Request Body:**
```json
{ "newPassword": "NewPass@123", "sendSMS": true }
```

---

### 4.2 College Profile

#### `GET /api/admin/college`
#### `PUT /api/admin/college`

**PUT Request Body:**
```json
{
  "nameEn": "Tribhuvan Model College",
  "nameNp": "त्रिभुवन मोडल कलेज",
  "affiliation": "TU",
  "registrationNumber": "TU-2045-001",
  "address": {
    "province": "Bagmati",
    "district": "Kathmandu",
    "municipality": "Kathmandu Metropolitan",
    "ward": "16",
    "street": "Dillibazar"
  },
  "contactNumbers": ["01-4123456", "01-4123457"],
  "email": "info@college.edu.np",
  "website": "https://college.edu.np",
  "workingDays": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  "shifts": [
    { "name": "Morning", "startTime": "06:45", "endTime": "12:00" },
    { "name": "Day", "startTime": "10:00", "endTime": "16:00" }
  ]
}
```

---

### 4.3 Academic Year Management

#### `GET /api/admin/academic-years`
#### `POST /api/admin/academic-years`

**POST Request Body:**
```json
{
  "yearBS": "2081-82",
  "yearAD": "2024-25",
  "startDateBS": "2081-04-01",
  "endDateBS": "2082-03-31",
  "isCurrent": true,
  "holidays": [
    { "dateBS": "2081-06-15", "name": "Dashain", "type": "national" },
    { "dateBS": "2081-07-01", "name": "Tihar", "type": "national" }
  ],
  "terms": [
    {
      "termNumber": 1,
      "name": "First Semester",
      "startDateBS": "2081-04-01",
      "endDateBS": "2081-09-30",
      "examStartDateBS": "2081-09-15",
      "examEndDateBS": "2081-09-30"
    }
  ]
}
```

---

#### `POST /api/admin/academic-years/[id]/promote-students`

Year-end bulk student promotion.

**Request Body:**
```json
{
  "programId": "uuid",
  "fromYear": 1,
  "toYear": 2,
  "eligibilityCriteria": {
    "minAttendance": 80,
    "feeCleared": true,
    "passedAllSubjects": false
  }
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "promoted": 85,
    "held": 12,
    "exceptions": [
      { "studentId": "uuid", "name": "Ram Sharma", "reason": "Attendance below 80%" }
    ]
  }
}
```

---

### 4.4 Program & Department

#### `GET /api/admin/programs`
#### `POST /api/admin/programs`
#### `GET /api/admin/programs/[id]`
#### `PUT /api/admin/programs/[id]`
#### `DELETE /api/admin/programs/[id]`

**POST Request Body:**
```json
{
  "name": "Bachelor of Business Studies",
  "nameNp": "व्यवसाय अध्ययन स्नातक",
  "code": "BBS",
  "faculty": "Management",
  "affiliation": "TU",
  "gradingSystem": "tu_annual",
  "programType": "annual",
  "durationYears": 4,
  "markWeightage": { "internal": 20, "external": 80 },
  "description": "4-year undergraduate program in Business Studies"
}
```

---

#### `GET /api/admin/programs/[id]/courses`
#### `POST /api/admin/programs/[id]/courses`

**POST Request Body:**
```json
{
  "name": "Business Mathematics",
  "code": "MGT101",
  "year": 1,
  "semester": 1,
  "creditHours": 3,
  "theoryCreditHours": 2,
  "practicalCreditHours": 1,
  "fullMarks": 100,
  "passMarks": 40,
  "theoryFullMarks": 80,
  "internalFullMarks": 20,
  "isElective": false
}
```
---

## 5. Admission Management Endpoints

### Base Path: `/api/admission`

---

### 5.1 Inquiry Management

#### `GET /api/admission/inquiry`

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `status` | string | new, contacted, visited, applied, admitted, rejected |
| `programId` | string | Filter by program |
| `startDate` | string | Date range start (BS) |
| `endDate` | string | Date range end (BS) |
| `search` | string | Search by name/phone |
| `page` | number | Pagination |
| `limit` | number | Items per page |

**Response (200):**
```json
{
  "success": true,
  "data": {
    "inquiries": [
      {
        "id": "uuid",
        "name": "Sita Rana",
        "phone": "9812345678",
        "email": "sita@gmail.com",
        "desiredProgram": { "id": "uuid", "name": "BCA", "code": "BCA" },
        "previousGPA": 3.80,
        "previousBoard": "NEB",
        "status": "contacted",
        "source": "walk_in",
        "inquiryDateBS": "2081-04-15",
        "followUpDateBS": "2081-04-18",
        "remarks": "Very interested in BCA program"
      }
    ],
    "total": 230,
    "page": 1,
    "limit": 20
  }
}
```

#### `POST /api/admission/inquiry`

**Request Body:**
```json
{
  "name": "Ram Kumar Sharma",
  "dob": "2058-05-12",
  "gender": "male",
  "phone": "9812345678",
  "email": "ram@gmail.com",
  "address": "Kathmandu",
  "previousSchool": "Greenland HS School",
  "previousBoard": "NEB",
  "previousGPA": 3.65,
  "desiredProgramId": "uuid",
  "source": "website",
  "remarks": "Interested in science program"
}
```

#### `PUT /api/admission/inquiry/[id]/status`

**Request Body:**
```json
{
  "status": "visited",
  "remarks": "Student visited campus, very impressed",
  "followUpDateBS": "2081-04-20"
}
```

#### `POST /api/admission/inquiry/bulk-sms`

Send bulk SMS to inquiries.

**Request Body:**
```json
{
  "inquiryIds": ["uuid1", "uuid2"],
  "message": "नमस्ते! हाम्रो कलेजमा BCA र BBS मा भर्ना खुल्ला छ। अधिक जानकारीका लागि सम्पर्क गर्नुहोस्।"
}
```

---

### 5.2 Online Application (Public)

#### `POST /api/admission/apply` *(Public endpoint — no auth required)*

**Request:** `multipart/form-data`

**Form Fields:**
```json
{
  "programId": "uuid",
  "fullNameEn": "Ram Kumar Sharma",
  "fullNameNp": "राम कुमार शर्मा",
  "dobAD": "2001-08-25",
  "dobBS": "2058-05-12",
  "gender": "male",
  "phone": "9812345678",
  "email": "ram@gmail.com",
  "address": "Kathmandu-16",
  "citizenshipNumber": "23-05-67-12345",
  "fatherName": "Hari Kumar Sharma",
  "motherName": "Sita Sharma",
  "guardianPhone": "9800000000",
  "previousEducation": [
    {
      "level": "SEE",
      "school": "ABC School",
      "board": "NEB",
      "gpa": 3.7,
      "passingYear": "2076"
    },
    {
      "level": "+2",
      "school": "XYZ College",
      "board": "NEB",
      "gpa": 3.5,
      "passingYear": "2078"
    }
  ]
}
```

**Files (multipart):**
- `seeMarksheet` — PDF/Image
- `plusTwoMarksheet` — PDF/Image
- `citizenship` — PDF/Image
- `characterCertificate` — PDF/Image
- `migrationCertificate` — PDF/Image (if applicable)
- `photo` — JPEG/PNG (passport size)

**Response (201):**
```json
{
  "success": true,
  "data": {
    "applicationId": "APP-2081-00456",
    "status": "submitted",
    "applicantName": "Ram Kumar Sharma",
    "program": "BCA",
    "submittedAt": "2081-04-20",
    "paymentRequired": true,
    "applicationFee": 500
  },
  "message": "Application submitted successfully. You will receive an SMS confirmation."
}
```

#### `GET /api/admission/apply/[applicationId]/status` *(Public)*

Track application status.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "applicationId": "APP-2081-00456",
    "applicantName": "Ram Kumar Sharma",
    "program": "BCA",
    "status": "document_verified",
    "steps": [
      { "step": "Application Submitted", "completed": true, "date": "2081-04-20" },
      { "step": "Document Verification", "completed": true, "date": "2081-04-22" },
      { "step": "Merit List", "completed": false },
      { "step": "Offer Letter", "completed": false },
      { "step": "Enrollment", "completed": false }
    ]
  }
}
```

---

### 5.3 Application Processing (Admin)

#### `GET /api/admission/applications`

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `status` | string | submitted, verified, shortlisted, admitted, rejected |
| `programId` | string | Filter by program |
| `page` | number | Pagination |
| `search` | string | Name or application ID |

#### `PUT /api/admission/applications/[id]/verify`

Document verification.

**Request Body:**
```json
{
  "documentsVerified": true,
  "verificationNotes": "All documents verified. SEE marksheet authentic.",
  "rejectedDocuments": []
}
```

#### `POST /api/admission/applications/merit-list`

Generate merit list for a program.

**Request Body:**
```json
{
  "programId": "uuid",
  "academicYearId": "uuid",
  "criteria": "gpa",
  "entranceExamWeight": 0,
  "previousGpaWeight": 100,
  "totalSeats": 60
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "meritList": [
      {
        "rank": 1,
        "applicationId": "APP-2081-00123",
        "name": "Anita Gurung",
        "previousGPA": 3.95,
        "meritScore": 3.95,
        "status": "shortlisted"
      }
    ],
    "totalApplicants": 145,
    "selectedCount": 60,
    "waitlistCount": 15
  }
}
```

#### `POST /api/admission/applications/[id]/offer-letter`

Generate and send offer letter.

**Request Body:**
```json
{
  "sendSMS": true,
  "sendEmail": true,
  "admissionDeadlineDateBS": "2081-05-15",
  "notes": "Please bring original documents on admission day."
}
```

**Response:** Returns offer letter PDF URL

#### `PUT /api/admission/applications/[id]/admit`

Complete student admission.

**Request Body:**
```json
{
  "admissionFeeCollected": true,
  "paymentMethod": "esewa",
  "transactionId": "TX-123456",
  "classId": "uuid",
  "scholarshipType": null,
  "scholarshipAmount": 0
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "studentId": "uuid",
    "rollNumber": "BCA-2081-001",
    "collegeRegistrationNumber": "TU-2081-BCA-001",
    "classAssigned": "BCA Year 1 Section A",
    "loginCredentials": {
      "username": "BCA-2081-001",
      "temporaryPassword": "Welcome@2081"
    },
    "idCardUrl": "/api/students/uuid/id-card"
  }
}
```

---

## 6. Student Management Endpoints

### Base Path: `/api/students`

---

#### `GET /api/students`

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `page` | number | Pagination |
| `limit` | number | Items per page |
| `programId` | string | Filter by program |
| `classId` | string | Filter by class |
| `year` | number | Academic year |
| `status` | string | active, inactive, graduated |
| `search` | string | Name, roll, CRN |
| `gender` | string | male, female, other |

**Response (200):**
```json
{
  "success": true,
  "data": {
    "students": [
      {
        "id": "uuid",
        "rollNumber": "BCA-2081-001",
        "fullNameEn": "Ram Kumar Sharma",
        "fullNameNp": "राम कुमार शर्मा",
        "photo": "/uploads/students/uuid.jpg",
        "program": { "name": "BCA", "code": "BCA" },
        "currentClass": { "year": 1, "semester": 1, "section": "A" },
        "status": "active",
        "mobile": "9812345678",
        "admissionDateBS": "2081-04-25"
      }
    ],
    "total": 450,
    "page": 1,
    "limit": 20
  }
}
```

---

#### `GET /api/students/[id]`

Full student profile.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "student": {
      "id": "uuid",
      "rollNumber": "BCA-2081-001",
      "collegeRegistrationNumber": "TU-2081-BCA-001",
      "fullNameEn": "Ram Kumar Sharma",
      "fullNameNp": "राम कुमार शर्मा",
      "dob": { "AD": "2001-08-25", "BS": "2058-05-12" },
      "gender": "male",
      "bloodGroup": "O+",
      "citizenshipNumber": "23-05-67-12345",
      "photo": "/uploads/students/uuid.jpg",
      "address": {
        "permanent": "Kathmandu-16",
        "temporary": "Kirtipur"
      },
      "program": { "id": "uuid", "name": "Bachelor of Computer Application", "code": "BCA" },
      "currentClass": { "year": 1, "semester": 1, "section": "A" },
      "guardian": {
        "fatherName": "Hari Kumar Sharma",
        "motherName": "Sita Sharma",
        "guardianPhone": "9800000000",
        "guardianOccupation": "Farmer"
      },
      "previousEducation": [...],
      "scholarshipType": null,
      "status": "active",
      "qrCode": "/api/students/uuid/qr",
      "documents": [...],
      "attendanceSummary": {
        "thisMonth": { "present": 22, "absent": 3, "total": 25, "percentage": 88 },
        "thisYear": { "present": 180, "absent": 20, "total": 200, "percentage": 90 }
      },
      "feeStatus": {
        "totalDue": 25000,
        "totalPaid": 20000,
        "balance": 5000
      }
    }
  }
}
```

#### `PUT /api/students/[id]`
#### `DELETE /api/students/[id]` *(Changes status to inactive)*

---

#### `GET /api/students/[id]/id-card`

Generate ID card as PDF.

**Response:** PDF file download

**Implementation:**
```typescript
import puppeteer from 'puppeteer';
import QRCode from 'qrcode';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const student = await getStudentById(params.id);
  if (!student) return NextResponse.json({ success: false, message: 'Not found' }, { status: 404 });

  const qrData = JSON.stringify({ id: student.id, roll: student.rollNumber });
  const qrCodeDataURL = await QRCode.toDataURL(qrData);

  const html = `
    <!DOCTYPE html>
    <html>
      <body style="font-family: Arial; width: 85mm; height: 54mm; margin: 0; padding: 8px;">
        <div style="display: flex; align-items: center; border: 2px solid #1a237e; border-radius: 8px; padding: 8px;">
          <div style="flex: 1;">
            <img src="${student.photo}" style="width: 35mm; height: 40mm; object-fit: cover; border-radius: 4px;" />
          </div>
          <div style="flex: 2; padding-left: 8px;">
            <h3 style="margin: 0; color: #1a237e; font-size: 10pt;">${student.fullNameEn}</h3>
            <p style="margin: 2px 0; font-size: 8pt;">Roll: ${student.rollNumber}</p>
            <p style="margin: 2px 0; font-size: 8pt;">Program: ${student.program.name}</p>
            <p style="margin: 2px 0; font-size: 8pt;">Year: ${student.currentClass.year}</p>
            <p style="margin: 2px 0; font-size: 8pt;">Blood: ${student.bloodGroup}</p>
            <img src="${qrCodeDataURL}" style="width: 20mm; height: 20mm;" />
          </div>
        </div>
      </body>
    </html>
  `;

  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setContent(html);
  const pdf = await page.pdf({ width: '85mm', height: '54mm' });
  await browser.close();

  return new NextResponse(pdf, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="id-card-${student.rollNumber}.pdf"`,
    }
  });
}
```

---

#### `GET /api/students/[id]/transcript`

Generate academic transcript as PDF.

#### `GET /api/students/[id]/results`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "student": { "name": "Ram Sharma", "rollNumber": "BCA-2081-001" },
    "results": [
      {
        "examId": "uuid",
        "examName": "First Semester Final 2081",
        "year": 1,
        "semester": 1,
        "subjects": [
          {
            "courseCode": "BCA101",
            "courseName": "Mathematics I",
            "creditHours": 3,
            "fullMarks": 100,
            "obtainedMarks": 78,
            "letterGrade": "B+",
            "gradePoint": 3.0,
            "status": "Pass"
          }
        ],
        "totalCreditHours": 18,
        "earnedCreditHours": 18,
        "semesterGPA": 3.12,
        "cgpa": 3.12,
        "remarks": "Pass"
      }
    ],
    "currentCGPA": 3.12
  }
}
```

---

#### `GET /api/students/[id]/attendance`

**Query Parameters:** `month` (BS), `year` (BS), `courseId`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "summary": {
      "present": 22,
      "absent": 3,
      "late": 1,
      "leave": 0,
      "total": 26,
      "percentage": 84.6,
      "threshold": 80,
      "status": "ok"
    },
    "calendar": [
      { "dateBS": "2081-05-01", "day": "Sunday", "status": "P" },
      { "dateBS": "2081-05-02", "day": "Monday", "status": "A" }
    ]
  }
}
```

---

#### `POST /api/students/[id]/promote`

Promote or hold a single student.

**Request Body:**
```json
{
  "action": "promote",
  "fromYear": 1,
  "toYear": 2,
  "fromSemester": 2,
  "toSemester": 3,
  "newClassId": "uuid",
  "remarks": "Promoted to Year 2"
}
```

---

#### `GET /api/students/bulk-id-cards`

Generate ID cards for multiple students.

**Query Parameters:** `classId`, `programId`, `year`

---

#### `PUT /api/students/[id]/status`

**Request Body:**
```json
{
  "status": "graduated",
  "effectiveDate": "2081-09-30",
  "remarks": "Successfully completed 4-year BBS program"
}
```

---

#### `GET /api/students/[id]/fees`

Student fee ledger.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "totalCharged": 85000,
    "totalPaid": 65000,
    "balance": 20000,
    "discount": 5000,
    "feeDetails": [
      {
        "feeHead": "Tuition Fee",
        "amount": 30000,
        "paid": 30000,
        "balance": 0,
        "lastPaymentDate": "2081-04-25"
      },
      {
        "feeHead": "Exam Fee",
        "amount": 2500,
        "paid": 0,
        "balance": 2500,
        "dueDate": "2081-09-01"
      }
    ],
    "paymentHistory": [
      {
        "receiptNumber": "2081-82/001",
        "date": "2081-04-25",
        "amount": 30000,
        "method": "esewa",
        "transactionId": "TX-12345"
      }
    ]
  }
}
```

---

#### Disciplinary Records

#### `GET /api/students/[id]/disciplinary`
#### `POST /api/students/[id]/disciplinary`

**POST Request Body:**
```json
{
  "type": "warning",
  "incidentDate": "2081-05-10",
  "description": "Found using mobile phone during exam",
  "actionTaken": "Verbal warning issued",
  "reportedBy": "staff-uuid",
  "notifyParent": true
}
```

---

## 7. Academic Management Endpoints

### Base Path: `/api/academics`

---

### 7.1 Class Management

#### `GET /api/academics/classes`

**Query Parameters:** `programId`, `academicYearId`, `year`, `semester`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "classes": [
      {
        "id": "uuid",
        "program": { "name": "BCA", "code": "BCA" },
        "year": 1,
        "semester": 1,
        "section": "A",
        "shift": "morning",
        "capacity": 60,
        "enrolled": 54,
        "classTeacher": { "name": "Ramesh Bahadur", "email": "ramesh@college.edu.np" }
      }
    ]
  }
}
```

#### `POST /api/academics/classes`

**Request Body:**
```json
{
  "programId": "uuid",
  "academicYearId": "uuid",
  "year": 1,
  "semester": 1,
  "section": "A",
  "shift": "morning",
  "capacity": 60,
  "classTeacherId": "staff-uuid"
}
```

#### `GET /api/academics/classes/[id]/students`

Get student roster for a class.

#### `POST /api/academics/classes/[id]/students`

Add student to class.

**Request Body:**
```json
{ "studentId": "uuid" }
```

#### `DELETE /api/academics/classes/[id]/students/[studentId]`

Remove/transfer student from class.

---

### 7.2 Timetable Management

#### `GET /api/academics/timetable`

**Query Parameters:** `classId`, `teacherId`, `academicYearId`, `week`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "timetable": [
      {
        "day": "Sunday",
        "periods": [
          {
            "periodNumber": 1,
            "startTime": "06:45",
            "endTime": "07:30",
            "course": { "name": "Mathematics I", "code": "BCA101" },
            "teacher": { "name": "Ramesh KC", "id": "uuid" },
            "room": "101"
          }
        ]
      }
    ],
    "classInfo": { "year": 1, "semester": 1, "section": "A" }
  }
}
```

#### `POST /api/academics/timetable`

Create or update timetable.

**Request Body:**
```json
{
  "classId": "uuid",
  "academicYearId": "uuid",
  "schedule": [
    {
      "day": "Sunday",
      "periods": [
        {
          "periodNumber": 1,
          "startTime": "06:45",
          "endTime": "07:30",
          "courseId": "uuid",
          "teacherId": "uuid",
          "room": "101"
        }
      ]
    }
  ]
}
```

#### `POST /api/academics/timetable/conflict-check`

Check for teacher/room conflicts before saving.

**Request Body:** Same as timetable creation

**Response (200):**
```json
{
  "success": true,
  "data": {
    "hasConflicts": true,
    "conflicts": [
      {
        "type": "teacher_conflict",
        "day": "Monday",
        "period": 3,
        "teacherName": "Ramesh KC",
        "conflictWith": "BCA Year 1 Section B"
      }
    ]
  }
}
```

#### `POST /api/academics/timetable/substitute`

Assign substitute teacher.

**Request Body:**
```json
{
  "originalTeacherId": "uuid",
  "substituteTeacherId": "uuid",
  "date": "2081-05-15",
  "periodNumbers": [1, 2]
}
```

---

### 7.3 Assignment Management

#### `GET /api/academics/assignments`

**Query Parameters:** `classId`, `courseId`, `teacherId`, `status`, `page`, `limit`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "assignments": [
      {
        "id": "uuid",
        "title": "Database Design Project",
        "description": "Design a normalized database for a library system",
        "course": { "name": "Database Management", "code": "BCA301" },
        "class": { "year": 2, "section": "A" },
        "teacher": { "name": "Sita Thapa" },
        "deadlineDateBS": "2081-06-01",
        "maxMarks": 20,
        "attachments": ["/uploads/assignments/brief.pdf"],
        "submittedCount": 42,
        "totalStudents": 55,
        "status": "active"
      }
    ]
  }
}
```

#### `POST /api/academics/assignments`

**Request:** `multipart/form-data`

**Form Fields:**
```json
{
  "title": "Database Design Project",
  "description": "Design a normalized database for a library system",
  "courseId": "uuid",
  "classId": "uuid",
  "deadlineDateBS": "2081-06-01",
  "maxMarks": 20,
  "notifyParents": false
}
```

**Files:** `attachments[]`

#### `GET /api/academics/assignments/[id]`
#### `PUT /api/academics/assignments/[id]`
#### `DELETE /api/academics/assignments/[id]`

---

#### `POST /api/academics/assignments/[id]/submit`

Student submits assignment.

**Request:** `multipart/form-data`

**Form Fields:**
```json
{ "remarks": "My project submission" }
```

**Files:** `submission`

**Response (201):**
```json
{
  "success": true,
  "data": {
    "submissionId": "uuid",
    "submittedAt": "2081-05-28 14:32",
    "status": "submitted"
  }
}
```

#### `GET /api/academics/assignments/[id]/submissions`

Get all submissions for an assignment (teacher view).

#### `PUT /api/academics/assignments/[id]/submissions/[submissionId]/mark`

Mark a submission.

**Request Body:**
```json
{
  "marksObtained": 17,
  "feedback": "Good work on normalization. Improve ER diagram.",
  "grade": "B+"
}
```

---

### 7.4 Study Materials

#### `GET /api/academics/materials`

**Query Parameters:** `courseId`, `classId`, `type` (note, slide, video, link)

#### `POST /api/academics/materials`

**Request:** `multipart/form-data`

**Form Fields:**
```json
{
  "title": "Unit 3: Normalization",
  "description": "Lecture notes on database normalization",
  "courseId": "uuid",
  "classId": "uuid",
  "type": "note",
  "unit": "3",
  "topic": "Normalization",
  "videoUrl": null,
  "isLocked": false,
  "unlockDateBS": null
}
```

**Files:** `material`

#### `DELETE /api/academics/materials/[id]`

---

## 8. Attendance Management Endpoints

### Base Path: `/api/attendance`

---

### 8.1 Mark Attendance

#### `POST /api/attendance/daily`

Mark daily attendance for a class.

**Request Body:**
```json
{
  "classId": "uuid",
  "courseId": "uuid",
  "dateBS": "2081-05-15",
  "period": 1,
  "attendance": [
    { "studentId": "uuid1", "status": "P" },
    { "studentId": "uuid2", "status": "A" },
    { "studentId": "uuid3", "status": "L", "reason": "Late by 10 minutes" },
    { "studentId": "uuid4", "status": "Lv", "reason": "Medical leave approved" }
  ]
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "recorded": 55,
    "present": 50,
    "absent": 3,
    "late": 1,
    "leave": 1,
    "lowAttendanceAlerts": ["uuid2"]
  },
  "message": "Attendance marked for 55 students"
}
```

**Implementation (src/app/api/attendance/daily/route.ts):**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { AppDataSource } from '@/lib/db/data-source';
import { Attendance, AttendanceStatus } from '@/entities/Attendance';
import { Student } from '@/entities/Student';
import { withAuth } from '@/lib/auth/middleware';
import { UserRole } from '@/entities/User';
import { sendAttendanceSMS } from '@/lib/sms/attendance';
import { adToBs } from '@/lib/utils/bs-calendar';

async function markAttendance(request: NextRequest) {
  const body = await request.json();
  const { classId, courseId, dateBS, period, attendance } = body;
  const user = (request as any).user;

  const dataSource = await AppDataSource.initialize();
  const attendanceRepo = dataSource.getRepository(Attendance);

  // Check if attendance already locked for this date/period
  const existing = await attendanceRepo.findOne({
    where: { class: { id: classId }, course: { id: courseId }, dateBS, period, isLocked: true }
  });
  if (existing) {
    return NextResponse.json({ success: false, message: 'Attendance already locked for this period' }, { status: 400 });
  }

  const savedAttendances = [];
  const lowAttendanceAlerts = [];

  for (const record of attendance) {
    const att = attendanceRepo.create({
      student: { id: record.studentId },
      class: { id: classId },
      course: courseId ? { id: courseId } : undefined,
      markedBy: { id: user.userId },
      dateBS,
      dateAD: new Date(),
      status: record.status as AttendanceStatus,
      reason: record.reason,
      period,
    });
    await attendanceRepo.save(att);
    savedAttendances.push(att);

    // Check attendance percentage for absent students
    if (record.status === 'A') {
      const percentage = await calculateAttendancePercentage(record.studentId);
      if (percentage < 80) {
        lowAttendanceAlerts.push(record.studentId);
        // Send SMS alert to parent
        await sendAttendanceSMS(record.studentId, percentage, dateBS);
      }
    }
  }

  return NextResponse.json({
    success: true,
    data: {
      recorded: savedAttendances.length,
      present: attendance.filter((a: any) => a.status === 'P').length,
      absent: attendance.filter((a: any) => a.status === 'A').length,
      late: attendance.filter((a: any) => a.status === 'L').length,
      leave: attendance.filter((a: any) => a.status === 'Lv').length,
      lowAttendanceAlerts,
    },
    message: `Attendance marked for ${savedAttendances.length} students`
  }, { status: 201 });
}

export const POST = withAuth(markAttendance, [UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TEACHER, UserRole.CLASS_TEACHER]);
```

---

#### `GET /api/attendance/daily`

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `classId` | string | Required |
| `dateBS` | string | Date in BS |
| `courseId` | string | For subject-wise |
| `period` | number | Period number |

---

#### `PUT /api/attendance/daily/[id]`

Edit attendance (with audit log).

**Request Body:**
```json
{
  "status": "P",
  "reason": "Student was actually present, clerical error",
  "editReason": "Correction - student was marked absent by mistake"
}
```

---

#### `POST /api/attendance/daily/lock`

Lock attendance after submission.

**Request Body:**
```json
{
  "classId": "uuid",
  "dateBS": "2081-05-15",
  "period": 1
}
```

---

#### `POST /api/attendance/qr-scan`

Mark attendance via QR code scan.

**Request Body:**
```json
{
  "qrData": "eyJpZCI6InV1aWQiLCJyb2xsIjoiQkNBLTIwODEtMDAxIn0=",
  "classId": "uuid",
  "courseId": "uuid",
  "dateBS": "2081-05-15",
  "period": 1
}
```

---

### 8.2 Attendance Reports

#### `GET /api/attendance/reports/monthly`

**Query Parameters:** `classId`, `monthBS`, `yearBS`, `studentId`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "class": { "year": 1, "section": "A", "program": "BCA" },
    "month": "Bhadra 2081",
    "workingDays": 26,
    "students": [
      {
        "studentId": "uuid",
        "rollNumber": "BCA-2081-001",
        "name": "Ram Sharma",
        "present": 22,
        "absent": 3,
        "late": 1,
        "leave": 0,
        "percentage": 88.46,
        "status": "ok",
        "dailyRecord": ["P","P","A","P","P","P","P","A","P","P"]
      }
    ],
    "defaulters": [
      { "studentId": "uuid2", "name": "Sita KC", "percentage": 72, "reason": "Below 80%" }
    ]
  }
}
```

#### `GET /api/attendance/reports/defaulters`

**Query Parameters:** `classId`, `programId`, `threshold` (default: 80), `academicYearId`

#### `GET /api/attendance/reports/student/[id]`

Individual student attendance report with calendar view.

---

### 8.3 Leave Management

#### `POST /api/attendance/leave/apply`

**Request:** `multipart/form-data`

**Form Fields:**
```json
{
  "studentId": "uuid",
  "leaveType": "medical",
  "startDateBS": "2081-05-20",
  "endDateBS": "2081-05-22",
  "reason": "Fever and viral infection",
  "totalDays": 3
}
```

**Files:** `document` (medical certificate)

#### `GET /api/attendance/leave`

**Query Parameters:** `studentId`, `classId`, `status`, `dateRange`

#### `PUT /api/attendance/leave/[id]/approve`

**Request Body:**
```json
{
  "status": "approved",
  "remarks": "Medical certificate verified. Leave approved."
}
```

---

## 9. Examination & Grading Endpoints

### Base Path: `/api/exams`

---

### 9.1 Exam Schedule

#### `GET /api/exams`

**Query Parameters:** `programId`, `academicYearId`, `type`, `year`, `semester`

#### `POST /api/exams`

**Request Body:**
```json
{
  "name": "First Semester Final Examination 2081",
  "programId": "uuid",
  "academicYearId": "uuid",
  "examType": "final",
  "year": 1,
  "semester": 1,
  "startDateBS": "2081-09-15",
  "endDateBS": "2081-09-30",
  "formFillStartDateBS": "2081-09-01",
  "formFillEndDateBS": "2081-09-10",
  "examFee": 1500,
  "examSchedule": [
    {
      "courseId": "uuid",
      "courseName": "Mathematics I",
      "dateBS": "2081-09-15",
      "startTime": "07:00",
      "endTime": "10:00",
      "room": "Block A Room 101",
      "fullMarks": 80,
      "passMarks": 32
    }
  ]
}
```

#### `PUT /api/exams/[id]`
#### `DELETE /api/exams/[id]`

#### `POST /api/exams/[id]/publish`

Publish exam schedule to students/parents.

**Request Body:**
```json
{
  "sendSMS": true,
  "sendEmail": true,
  "notifyParents": true
}
```

---

### 9.2 Admit Cards

#### `GET /api/exams/[id]/admit-cards/eligibility`

Check eligibility for all students.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "eligible": [
      {
        "studentId": "uuid",
        "name": "Ram Sharma",
        "rollNumber": "BCA-2081-001",
        "attendancePercentage": 88,
        "feeCleared": true,
        "eligible": true
      }
    ],
    "ineligible": [
      {
        "studentId": "uuid2",
        "name": "Sita KC",
        "rollNumber": "BCA-2081-015",
        "attendancePercentage": 72,
        "feeCleared": false,
        "eligible": false,
        "reasons": ["Attendance below 80%", "Pending fee: NPR 5000"]
      }
    ]
  }
}
```

#### `POST /api/exams/[id]/admit-cards/generate`

Generate admit cards for eligible students.

**Request Body:**
```json
{
  "studentIds": ["uuid1", "uuid2"],
  "overrideIneligible": false
}
```

#### `GET /api/exams/[id]/admit-cards/[studentId]`

Download individual admit card as PDF.

#### `GET /api/exams/[id]/admit-cards/bulk`

Download all admit cards as ZIP.

---

### 9.3 Marks Entry

#### `GET /api/exams/[id]/marks`

**Query Parameters:** `courseId`, `classId`

#### `POST /api/exams/[id]/marks`

Enter marks for a subject.

**Request Body:**
```json
{
  "courseId": "uuid",
  "classId": "uuid",
  "marks": [
    {
      "studentId": "uuid1",
      "theoryMarks": 65,
      "practicalMarks": 18,
      "internalMarks": 17,
      "externalMarks": 65,
      "graceMarks": 0
    },
    {
      "studentId": "uuid2",
      "theoryMarks": null,
      "practicalMarks": null,
      "internalMarks": 15,
      "externalMarks": null,
      "remarks": "Absent"
    }
  ]
}
```

**Implementation (src/app/api/exams/[id]/marks/route.ts):**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { AppDataSource } from '@/lib/db/data-source';
import { Mark } from '@/entities/Mark';
import { calculateGrade } from '@/lib/utils/grading';
import { withAuth } from '@/lib/auth/middleware';
import { UserRole } from '@/entities/User';

async function enterMarks(request: NextRequest, { params }: { params: { id: string } }) {
  const body = await request.json();
  const { courseId, classId, marks } = body;
  const user = (request as any).user;

  const dataSource = await AppDataSource.initialize();
  const markRepo = dataSource.getRepository(Mark);

  const savedMarks = [];

  for (const studentMark of marks) {
    const totalMarks = (studentMark.theoryMarks || 0) + (studentMark.practicalMarks || 0) + (studentMark.graceMarks || 0);
    const { letterGrade, gradePoint } = calculateGrade(totalMarks, studentMark.gradingSystem);

    const existing = await markRepo.findOne({
      where: {
        student: { id: studentMark.studentId },
        exam: { id: params.id },
        course: { id: courseId }
      }
    });

    if (existing && existing.status === 'locked') {
      continue; // Skip locked marks
    }

    const mark = existing || markRepo.create({
      student: { id: studentMark.studentId },
      exam: { id: params.id },
      course: { id: courseId },
      enteredBy: { id: user.userId }
    });

    mark.theoryMarks = studentMark.theoryMarks;
    mark.practicalMarks = studentMark.practicalMarks;
    mark.internalMarks = studentMark.internalMarks;
    mark.externalMarks = studentMark.externalMarks;
    mark.totalMarks = totalMarks;
    mark.letterGrade = letterGrade;
    mark.gradePoint = gradePoint;
    mark.graceMarks = studentMark.graceMarks || 0;
    mark.remarks = studentMark.remarks;
    mark.status = 'submitted';

    await markRepo.save(mark);
    savedMarks.push(mark);
  }

  return NextResponse.json({
    success: true,
    data: { savedCount: savedMarks.length },
    message: 'Marks saved successfully'
  });
}

export const POST = withAuth(enterMarks, [UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TEACHER]);
```

---

### Grading Utility (src/lib/utils/grading.ts)

```typescript
export type GradingSystem = 'tu_semester' | 'tu_annual' | 'neb' | 'ku' | 'pu';

interface GradeResult {
  letterGrade: string;
  gradePoint: number;
  remarks: string;
}

const TU_SEMESTER_SCALE = [
  { min: 90, max: 100, grade: 'A+', point: 4.0 },
  { min: 85, max: 89, grade: 'A', point: 3.7 },
  { min: 80, max: 84, grade: 'A-', point: 3.3 },
  { min: 75, max: 79, grade: 'B+', point: 3.0 },
  { min: 70, max: 74, grade: 'B', point: 2.7 },
  { min: 65, max: 69, grade: 'B-', point: 2.3 },
  { min: 60, max: 64, grade: 'C+', point: 2.0 },
  { min: 55, max: 59, grade: 'C', point: 1.7 },
  { min: 50, max: 54, grade: 'C-', point: 1.3 },
  { min: 45, max: 49, grade: 'D+', point: 1.0 },
  { min: 40, max: 44, grade: 'D', point: 0.7 },
  { min: 0, max: 39, grade: 'NG', point: 0.0 },
];

const NEB_SCALE = [
  { min: 90, max: 100, grade: 'A+', point: 4.0 },
  { min: 80, max: 89, grade: 'A', point: 3.6 },
  { min: 70, max: 79, grade: 'B+', point: 3.2 },
  { min: 60, max: 69, grade: 'B', point: 2.8 },
  { min: 50, max: 59, grade: 'C+', point: 2.4 },
  { min: 40, max: 49, grade: 'C', point: 2.0 },
  { min: 35, max: 39, grade: 'D+', point: 1.6 },
  { min: 0, max: 34, grade: 'NG', point: 0.0 },
];

export function calculateGrade(percentage: number, system: GradingSystem = 'tu_semester'): GradeResult {
  const scale = system === 'neb' ? NEB_SCALE : TU_SEMESTER_SCALE;
  const found = scale.find(s => percentage >= s.min && percentage <= s.max);
  const entry = found || scale[scale.length - 1];

  return {
    letterGrade: entry.grade,
    gradePoint: entry.point,
    remarks: entry.grade === 'NG' ? 'Fail' : 'Pass',
  };
}

export function calculateCGPA(
  subjectResults: { gradePoint: number; creditHours: number }[]
): number {
  const totalGradePoints = subjectResults.reduce((sum, s) => sum + (s.gradePoint * s.creditHours), 0);
  const totalCreditHours = subjectResults.reduce((sum, s) => sum + s.creditHours, 0);
  return totalCreditHours > 0 ? parseFloat((totalGradePoints / totalCreditHours).toFixed(2)) : 0;
}
```

---

#### `PUT /api/exams/[id]/marks/verify`

HOD/Controller verifies marks.

**Request Body:**
```json
{
  "courseId": "uuid",
  "classId": "uuid",
  "verified": true,
  "remarks": "Marks verified by HOD"
}
```

#### `PUT /api/exams/[id]/marks/lock`

Lock marks after verification.

---

### 9.4 Results

#### `POST /api/exams/[id]/results/generate`

Generate results for all students.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "totalStudents": 55,
    "passed": 50,
    "failed": 5,
    "passPercentage": 90.9,
    "topper": {
      "name": "Anita Gurung",
      "rollNumber": "BCA-2081-003",
      "cgpa": 3.85
    }
  }
}
```

#### `POST /api/exams/[id]/results/publish`

Publish results to student/parent portals.

**Request Body:**
```json
{
  "sendSMS": true,
  "sendEmail": true,
  "message": "Your exam results for First Semester have been published."
}
```

#### `GET /api/exams/[id]/results/marksheet/[studentId]`

Generate individual marksheet PDF.

#### `GET /api/exams/[id]/results/bulk-marksheets`

Generate all marksheets as ZIP.

#### `GET /api/exams/[id]/results/ranklist`

Get rank list for an exam.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "rankList": [
      { "rank": 1, "name": "Anita Gurung", "rollNumber": "BCA-2081-003", "cgpa": 3.85, "totalMarks": 412 },
      { "rank": 2, "name": "Bikash Rai", "rollNumber": "BCA-2081-007", "cgpa": 3.72, "totalMarks": 398 }
    ]
  }
}
```

---

## 10. Fee & Accounts Endpoints

### Base Path: `/api/fees`

---

### 10.1 Fee Structure

#### `GET /api/fees/structure`

**Query Parameters:** `programId`, `year`, `academicYearBS`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "feeStructures": [
      {
        "id": "uuid",
        "program": { "name": "BCA", "code": "BCA" },
        "category": "tuition",
        "name": "Tuition Fee - Year 1",
        "amount": 30000,
        "year": 1,
        "academicYearBS": "2081-82"
      }
    ]
  }
}
```

#### `POST /api/fees/structure`

**Request Body:**
```json
{
  "programId": "uuid",
  "academicYearBS": "2081-82",
  "feeHeads": [
    { "category": "tuition", "name": "Tuition Fee", "amount": 30000, "year": 1 },
    { "category": "library", "name": "Library Fee", "amount": 1000, "year": 1 },
    { "category": "lab", "name": "Lab Fee", "amount": 3000, "year": 1 },
    { "category": "exam_fee", "name": "Examination Fee", "amount": 2500, "year": 1 }
  ]
}
```

---

### 10.2 Fee Collection

#### `GET /api/fees/student/[studentId]`

Get student fee ledger.

#### `POST /api/fees/collect`

Collect payment (Cash/Cheque/Bank).

**Request Body:**
```json
{
  "studentId": "uuid",
  "feeHeads": [
    { "feeStructureId": "uuid", "name": "Tuition Fee", "amount": 30000 }
  ],
  "totalAmount": 30000,
  "discountAmount": 0,
  "paidAmount": 30000,
  "paymentMethod": "cash",
  "chequeNumber": null,
  "bankName": null,
  "paymentDateBS": "2081-05-15",
  "remarks": ""
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "receiptNumber": "2081-82/0234",
    "receiptUrl": "/api/fees/receipts/uuid",
    "studentName": "Ram Sharma",
    "paidAmount": 30000,
    "balance": 5000,
    "paymentDate": "2081-05-15"
  },
  "message": "Payment collected successfully. Receipt generated."
}
```

**Implementation (src/app/api/fees/collect/route.ts):**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { AppDataSource } from '@/lib/db/data-source';
import { Payment, PaymentMethod, PaymentStatus } from '@/entities/Payment';
import { generateReceiptNumber } from '@/lib/utils/receipt';
import { sendFeeSMS } from '@/lib/sms/fee';
import { withAuth } from '@/lib/auth/middleware';
import { UserRole } from '@/entities/User';

async function collectFee(request: NextRequest) {
  const body = await request.json();
  const user = (request as any).user;

  const dataSource = await AppDataSource.initialize();
  const paymentRepo = dataSource.getRepository(Payment);

  const receiptNumber = await generateReceiptNumber(body.paymentDateBS);

  const payment = paymentRepo.create({
    student: { id: body.studentId },
    receiptNumber,
    feeHeads: body.feeHeads,
    totalAmount: body.totalAmount,
    discountAmount: body.discountAmount || 0,
    paidAmount: body.paidAmount,
    paymentMethod: body.paymentMethod as PaymentMethod,
    status: PaymentStatus.COMPLETED,
    chequeNumber: body.chequeNumber,
    bankName: body.bankName,
    paymentDateBS: body.paymentDateBS,
    paymentDateAD: new Date(),
    collectedBy: user.userId,
    remarks: body.remarks,
  });

  await paymentRepo.save(payment);

  // Send SMS confirmation
  await sendFeeSMS(body.studentId, receiptNumber, body.paidAmount);

  return NextResponse.json({
    success: true,
    data: {
      receiptNumber,
      receiptUrl: `/api/fees/receipts/${payment.id}`,
      paidAmount: body.paidAmount,
    },
    message: 'Payment collected successfully'
  }, { status: 201 });
}

export const POST = withAuth(collectFee, [UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.ACCOUNTANT]);
```

---

#### `GET /api/fees/receipts/[id]`

Download receipt as PDF.

---

### 10.3 Online Payment (eSewa & Khalti)

#### `POST /api/fees/online/initiate`

Initiate online payment.

**Request Body:**
```json
{
  "studentId": "uuid",
  "feeHeads": [
    { "feeStructureId": "uuid", "name": "Tuition Fee", "amount": 30000 }
  ],
  "totalAmount": 30000,
  "gateway": "esewa"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "gateway": "esewa",
    "paymentUrl": "https://esewa.com.np/epay/main",
    "formData": {
      "amt": 30000,
      "psc": 0,
      "pdc": 0,
      "txAmt": 0,
      "tAmt": 30000,
      "pid": "CMS-2081-uuid",
      "scd": "EPAYTEST",
      "su": "http://localhost:3000/payment/esewa/success",
      "fu": "http://localhost:3000/payment/esewa/failure"
    }
  }
}
```

#### `POST /api/fees/payment/esewa/callback`

eSewa payment callback (webhook).

**Implementation (src/app/api/fees/payment/esewa/callback/route.ts):**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const oid = searchParams.get('oid');
  const amt = searchParams.get('amt');
  const refId = searchParams.get('refId');

  if (!oid || !amt || !refId) {
    return NextResponse.json({ success: false, message: 'Invalid callback' }, { status: 400 });
  }

  // Verify payment with eSewa
  const verifyUrl = `https://esewa.com.np/epay/transrec`;
  const params = new URLSearchParams({
    amt: amt!,
    scd: process.env.ESEWA_MERCHANT_CODE!,
    rid: refId!,
    pid: oid!,
  });

  const verifyResponse = await fetch(verifyUrl, {
    method: 'POST',
    body: params,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });

  const verifyText = await verifyResponse.text();

  if (verifyText.includes('<response_code>Success</response_code>')) {
    // Update payment record in DB
    await updatePaymentStatus(oid!, 'completed', refId!);
    return NextResponse.redirect('/payment/success');
  } else {
    await updatePaymentStatus(oid!, 'failed', refId!);
    return NextResponse.redirect('/payment/failure');
  }
}
```

#### `POST /api/fees/payment/khalti/callback`

Khalti payment callback.

**Implementation:**
```typescript
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { token, amount, pidx } = body;

  // Verify with Khalti
  const response = await fetch('https://khalti.com/api/v2/payment/verify/', {
    method: 'POST',
    headers: {
      'Authorization': `Key ${process.env.KHALTI_SECRET_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ token, amount })
  });

  const data = await response.json();

  if (data.idx) {
    await updatePaymentStatus(pidx, 'completed', data.idx);
    return NextResponse.json({ success: true });
  } else {
    await updatePaymentStatus(pidx, 'failed', null);
    return NextResponse.json({ success: false }, { status: 400 });
  }
}
```

---

### 10.4 Fee Defaulters

#### `GET /api/fees/defaulters`

**Query Parameters:** `programId`, `classId`, `minBalance`, `agingDays`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "defaulters": [
      {
        "studentId": "uuid",
        "name": "Ram Sharma",
        "rollNumber": "BCA-2081-001",
        "program": "BCA",
        "year": 2,
        "pendingAmount": 15000,
        "pendingFeeHeads": ["Tuition Fee Q2", "Exam Fee"],
        "agingDays": 45,
        "parentPhone": "9800000000"
      }
    ],
    "totalDefaulters": 23,
    "totalPendingAmount": 345000
  }
}
```

#### `POST /api/fees/defaulters/send-reminder`

**Request Body:**
```json
{
  "studentIds": ["uuid1", "uuid2"],
  "message": "Dear Parent, your ward has pending fee of NPR {amount}. Please clear by {date}."
}
```

---

### 10.5 Scholarship Management

#### `GET /api/fees/scholarships`
#### `POST /api/fees/scholarships`

**POST Request Body:**
```json
{
  "name": "Merit Scholarship 2081",
  "type": "merit",
  "eligibilityCriteria": {
    "minGPA": 3.5,
    "maxFamilyIncome": null,
    "programIds": ["uuid1"]
  },
  "discountType": "percentage",
  "discountValue": 50,
  "applicableFeeHeads": ["tuition"],
  "totalBudget": 500000,
  "maxBeneficiaries": 10
}
```

#### `POST /api/fees/scholarships/[id]/apply`

Student applies for scholarship.

#### `PUT /api/fees/scholarships/applications/[id]/approve`

---

### 10.6 Accounts / Ledger

#### `GET /api/accounts/ledger`

**Query Parameters:** `startDateBS`, `endDateBS`, `category`

#### `POST /api/accounts/ledger`

Record income/expense.

**Request Body:**
```json
{
  "type": "expense",
  "category": "utilities",
  "description": "Electricity bill for Bhadra 2081",
  "amount": 15000,
  "paymentMethod": "bank_transfer",
  "dateBS": "2081-05-15",
  "voucherNumber": "EXP-2081-234",
  "remarks": "Electricity bill NEA"
}
```

#### `GET /api/accounts/reports/trial-balance`
#### `GET /api/accounts/reports/income-statement`
#### `GET /api/accounts/reports/balance-sheet`

**Query Parameters:** `startDateBS`, `endDateBS`
---

## 11. Library Management Endpoints

### Base Path: `/api/library`

---

### 11.1 Book Catalog

#### `GET /api/library/catalog`

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `search` | string | Title, author, ISBN |
| `category` | string | Dewey category |
| `language` | string | nepali, english |
| `available` | boolean | Only show available books |
| `page` | number | Pagination |
| `limit` | number | Items per page |

**Response (200):**
```json
{
  "success": true,
  "data": {
    "books": [
      {
        "id": "uuid",
        "title": "Introduction to Algorithms",
        "author": "Cormen, Leiserson",
        "publisher": "MIT Press",
        "isbn": "978-0262033848",
        "edition": "4th",
        "publishedYear": "2022",
        "category": "Computer Science",
        "language": "English",
        "totalCopies": 5,
        "availableCopies": 3,
        "shelfLocation": "CS-A-12",
        "accessionNumber": "LIB-2081-0234",
        "coverImage": "/uploads/books/cs101.jpg",
        "qrCode": "/api/library/books/uuid/qr"
      }
    ],
    "total": 2345,
    "page": 1,
    "limit": 20
  }
}
```

#### `POST /api/library/catalog`

**Request:** `multipart/form-data`

**Form Fields:**
```json
{
  "title": "Database System Concepts",
  "author": "Abraham Silberschatz",
  "publisher": "McGraw Hill",
  "isbn": "978-1260084504",
  "edition": "7th",
  "publishedYear": "2019",
  "category": "Computer Science",
  "language": "English",
  "totalCopies": 3,
  "shelfLocation": "CS-B-05",
  "purchasePrice": 2500,
  "purchaseDateBS": "2081-04-01"
}
```

**Files:** `coverImage`

#### `PUT /api/library/catalog/[id]`
#### `DELETE /api/library/catalog/[id]`

#### `GET /api/library/catalog/[id]/qr`

Generate QR code for a book.

---

### 11.2 Issue & Return

#### `POST /api/library/issue`

Issue book to student/staff.

**Request Body:**
```json
{
  "bookId": "uuid",
  "borrowerId": "student-uuid",
  "borrowerType": "student",
  "loanPeriodDays": 14
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "issueId": "uuid",
    "book": { "title": "Introduction to Algorithms", "accessionNumber": "LIB-2081-0234" },
    "borrower": { "name": "Ram Sharma", "rollNumber": "BCA-2081-001" },
    "issueDateBS": "2081-05-15",
    "dueDateBS": "2081-05-29",
    "dueDateMessage": "Please return by 2081-05-29. Fine: NPR 5 per day after due date."
  },
  "message": "Book issued successfully"
}
```

**Implementation (src/app/api/library/issue/route.ts):**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { AppDataSource } from '@/lib/db/data-source';
import { Book } from '@/entities/Book';
import { BookIssue, BookIssueStatus } from '@/entities/BookIssue';
import { adToBs, addDaysBS } from '@/lib/utils/bs-calendar';
import { sendSMS } from '@/lib/sms/sparrow';
import { withAuth } from '@/lib/auth/middleware';
import { UserRole } from '@/entities/User';

async function issueBook(request: NextRequest) {
  const body = await request.json();
  const { bookId, borrowerId, borrowerType, loanPeriodDays = 14 } = body;
  const user = (request as any).user;

  const dataSource = await AppDataSource.initialize();
  const bookRepo = dataSource.getRepository(Book);
  const issueRepo = dataSource.getRepository(BookIssue);

  const book = await bookRepo.findOne({ where: { id: bookId } });
  if (!book) return NextResponse.json({ success: false, message: 'Book not found' }, { status: 404 });
  if (book.availableCopies <= 0) {
    return NextResponse.json({ success: false, message: 'No copies available' }, { status: 400 });
  }

  // Check borrower limit (max 2 books per student)
  const currentIssued = await issueRepo.count({
    where: { borrowerId, borrowerType, status: BookIssueStatus.ISSUED }
  });
  if (currentIssued >= 2) {
    return NextResponse.json({ success: false, message: 'Maximum 2 books allowed per student' }, { status: 400 });
  }

  // Check overdue books
  const overdue = await issueRepo.findOne({
    where: { borrowerId, borrowerType, status: BookIssueStatus.OVERDUE }
  });
  if (overdue) {
    return NextResponse.json({ success: false, message: 'Borrower has overdue books. Clear dues first.' }, { status: 400 });
  }

  const todayBS = adToBs(new Date());
  const dueDateBS = addDaysBS(todayBS, loanPeriodDays);

  const issue = issueRepo.create({
    book,
    borrowerId,
    borrowerType,
    issuedBy: { id: user.userId },
    issueDateBS: todayBS,
    issueDateAD: new Date(),
    dueDateBS,
    dueDateAD: new Date(Date.now() + loanPeriodDays * 24 * 60 * 60 * 1000),
    status: BookIssueStatus.ISSUED,
  });

  await issueRepo.save(issue);

  // Decrement available copies
  await bookRepo.update(bookId, { availableCopies: book.availableCopies - 1 });

  return NextResponse.json({ success: true, data: { issueId: issue.id, book: { title: book.title }, dueDateBS }, message: 'Book issued successfully' }, { status: 201 });
}

export const POST = withAuth(issueBook, [UserRole.SUPER_ADMIN, UserRole.LIBRARIAN]);
```

---

#### `POST /api/library/return`

Return a book.

**Request Body:**
```json
{ "issueId": "uuid" }
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "book": { "title": "Introduction to Algorithms" },
    "borrower": { "name": "Ram Sharma" },
    "issueDateBS": "2081-05-01",
    "returnDateBS": "2081-05-20",
    "dueDateBS": "2081-05-15",
    "daysOverdue": 5,
    "fineAmount": 25,
    "finePaid": false
  },
  "message": "Book returned. Fine of NPR 25 is pending."
}
```

#### `POST /api/library/return/pay-fine`

**Request Body:**
```json
{
  "issueId": "uuid",
  "fineAmount": 25,
  "paymentMethod": "cash"
}
```

---

#### `POST /api/library/renew`

Renew book (extend due date).

**Request Body:**
```json
{
  "issueId": "uuid",
  "extensionDays": 7
}
```

---

### 11.3 Library Reports

#### `GET /api/library/reports/overdue`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "overdueBooks": [
      {
        "issueId": "uuid",
        "book": { "title": "Database Concepts", "accessionNumber": "LIB-2081-0125" },
        "borrower": { "name": "Sita KC", "rollNumber": "BCA-2081-015", "phone": "9812345678" },
        "dueDateBS": "2081-05-01",
        "daysOverdue": 14,
        "fineAccrued": 70
      }
    ],
    "totalOverdue": 12,
    "totalFineAccrued": 840
  }
}
```

#### `GET /api/library/reports/popular-books`

**Response:** Most borrowed books ranking.

#### `GET /api/library/reports/member-activity/[memberId]`

---

### 11.4 Library Members

#### `GET /api/library/members`

**Query Parameters:** `type` (student/staff), `page`, `search`

#### `PUT /api/library/members/[id]/suspend`

Suspend library privileges.

**Request Body:**
```json
{
  "reason": "Overdue fine pending",
  "suspendUntilBS": "2081-06-01"
}
```

---

## 12. Staff / HRMS Endpoints

### Base Path: `/api/staff`

---

### 12.1 Staff Records

#### `GET /api/staff`

**Query Parameters:** `department`, `designation`, `employmentType`, `isActive`, `search`, `page`, `limit`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "staff": [
      {
        "id": "uuid",
        "staffId": "TCH-2075-001",
        "fullNameEn": "Ramesh Bahadur Thapa",
        "designation": "lecturer",
        "department": "Computer Science",
        "employmentType": "permanent",
        "phone": "9800000001",
        "email": "ramesh@college.edu.np",
        "joinDate": "2075-04-01",
        "isActive": true,
        "photo": "/uploads/staff/uuid.jpg"
      }
    ],
    "total": 45,
    "page": 1,
    "limit": 20
  }
}
```

#### `POST /api/staff`

**Request:** `multipart/form-data`

**Form Fields:**
```json
{
  "fullNameEn": "Ramesh Bahadur Thapa",
  "fullNameNp": "रमेश बहादुर थापा",
  "dob": "1985-05-15",
  "dobBS": "2042-02-02",
  "gender": "male",
  "bloodGroup": "B+",
  "citizenshipNumber": "23-05-67-98765",
  "panNumber": "301234567",
  "epfNumber": "EPF-123456",
  "teachingLicenseNumber": "TL-2075-12345",
  "teachingLicenseExpiry": "2085-04-01",
  "department": "Computer Science",
  "designation": "lecturer",
  "employmentType": "permanent",
  "joinDate": "2075-04-01",
  "basicSalary": 35000,
  "allowances": [
    { "type": "HRA", "amount": 5000 },
    { "type": "Transport", "amount": 2000 },
    { "type": "Medical", "amount": 1500 }
  ],
  "bankName": "Nepal Investment Bank",
  "bankAccountNumber": "1234567890",
  "bankBranch": "Kathmandu",
  "qualifications": [
    { "level": "Master", "degree": "MCA", "university": "TU", "passedYear": "2069", "percentage": 76 }
  ],
  "permanentAddress": "Lalitpur-14",
  "temporaryAddress": "Kathmandu-16",
  "phone": "9800000001",
  "email": "ramesh@college.edu.np"
}
```

**Files:** `photo`, `citizenship`, `qualificationCertificates[]`, `teachingLicense`

#### `GET /api/staff/[id]`
#### `PUT /api/staff/[id]`

---

### 12.2 Staff Attendance

#### `POST /api/staff/attendance`

**Request Body:**
```json
{
  "dateBS": "2081-05-15",
  "attendance": [
    { "staffId": "uuid1", "status": "present", "checkIn": "09:45", "checkOut": "17:30" },
    { "staffId": "uuid2", "status": "absent" },
    { "staffId": "uuid3", "status": "late", "checkIn": "10:15", "checkOut": "17:30" }
  ]
}
```

#### `GET /api/staff/attendance/monthly`

**Query Parameters:** `monthBS`, `yearBS`, `staffId`, `department`

---

### 12.3 Leave Management

#### `GET /api/staff/leave`

**Query Parameters:** `staffId`, `status`, `type`, `page`

#### `POST /api/staff/leave/apply`

**Request:** `multipart/form-data`

**Form Fields:**
```json
{
  "staffId": "uuid",
  "leaveType": "sick",
  "startDateBS": "2081-05-20",
  "endDateBS": "2081-05-22",
  "totalDays": 3,
  "reason": "Viral fever",
  "substituteTeacherId": "uuid"
}
```

**Files:** `document`

#### `PUT /api/staff/leave/[id]/approve`

**Request Body:**
```json
{
  "status": "approved",
  "remarks": "Approved. Substitute assigned.",
  "approvedBy": "hod-uuid"
}
```

#### `GET /api/staff/leave/balance/[staffId]`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "staffId": "uuid",
    "name": "Ramesh Thapa",
    "leaveBalance": {
      "annual": { "entitled": 18, "taken": 5, "remaining": 13 },
      "sick": { "entitled": 12, "taken": 3, "remaining": 9 },
      "casual": { "entitled": 6, "taken": 2, "remaining": 4 },
      "maternity": { "entitled": 98, "taken": 0, "remaining": 98 }
    }
  }
}
```

#### `GET /api/staff/leave/calendar`

Who is on leave today/this week.

---

### 12.4 Payroll

#### `GET /api/staff/payroll`

**Query Parameters:** `monthBS`, `yearBS`, `staffId`, `department`

#### `POST /api/staff/payroll/generate`

Generate payroll for a month.

**Request Body:**
```json
{
  "monthBS": "Bhadra",
  "yearBS": "2081",
  "staffIds": null
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "payrollSummary": {
      "totalStaff": 45,
      "totalGrossSalary": 1500000,
      "totalEPFDeduction": 150000,
      "totalTaxDeduction": 85000,
      "totalNetSalary": 1265000
    },
    "payslips": [
      {
        "staffId": "uuid",
        "name": "Ramesh Thapa",
        "basicSalary": 35000,
        "allowances": { "HRA": 5000, "Transport": 2000, "Medical": 1500 },
        "grossSalary": 43500,
        "deductions": {
          "EPF": 3500,
          "tax": 2200,
          "loanRecovery": 0,
          "LOP": 0
        },
        "netSalary": 37800,
        "month": "Bhadra 2081"
      }
    ]
  }
}
```

**Implementation includes Nepal Tax Calculation:**
```typescript
// src/lib/utils/payroll.ts

export interface SalaryDetails {
  basicSalary: number;
  allowances: { type: string; amount: number }[];
  deductions: { type: string; amount: number }[];
  lopDays: number;
  workingDays: number;
}

export function calculateNetSalary(details: SalaryDetails) {
  const grossSalary = details.basicSalary + details.allowances.reduce((sum, a) => sum + a.amount, 0);

  // LOP Deduction
  const lopDeduction = (details.basicSalary / details.workingDays) * details.lopDays;

  // EPF = 10% of Basic Salary (Employee contribution)
  const epfEmployee = Math.round(details.basicSalary * 0.10);
  const epfEmployer = Math.round(details.basicSalary * 0.10);

  // Nepal Income Tax (FY 2081-82)
  const annualIncome = (grossSalary - lopDeduction) * 12;
  const annualTax = calculateNepalIncomeTax(annualIncome);
  const monthlyTax = Math.round(annualTax / 12);

  const totalDeductions = lopDeduction + epfEmployee + monthlyTax +
    details.deductions.reduce((sum, d) => sum + d.amount, 0);

  return {
    grossSalary,
    lopDeduction,
    epfEmployee,
    epfEmployer,
    monthlyTax,
    totalDeductions,
    netSalary: grossSalary - totalDeductions,
  };
}

export function calculateNepalIncomeTax(annualIncome: number): number {
  // Nepal Tax Slabs FY 2081-82 (Individual)
  // 0 – 5,00,000: 1%
  // 5,00,001 – 7,00,000: 10%
  // 7,00,001 – 10,00,000: 20%
  // 10,00,001 – 20,00,000: 30%
  // Above 20,00,000: 36%

  let tax = 0;

  if (annualIncome <= 500000) {
    tax = annualIncome * 0.01;
  } else if (annualIncome <= 700000) {
    tax = 5000 + (annualIncome - 500000) * 0.10;
  } else if (annualIncome <= 1000000) {
    tax = 25000 + (annualIncome - 700000) * 0.20;
  } else if (annualIncome <= 2000000) {
    tax = 85000 + (annualIncome - 1000000) * 0.30;
  } else {
    tax = 385000 + (annualIncome - 2000000) * 0.36;
  }

  return Math.round(tax);
}
```

#### `GET /api/staff/payroll/[staffId]/payslip/[monthBS]`

Download payslip as PDF.

#### `POST /api/staff/payroll/approve`

Admin approves payroll.

**Request Body:**
```json
{ "monthBS": "Bhadra", "yearBS": "2081" }
```

#### `GET /api/staff/payroll/bank-file`

Generate bank batch transfer file.

---

### 12.5 Teacher Workload

#### `GET /api/staff/[id]/workload`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "staff": { "name": "Ramesh Thapa", "designation": "Lecturer" },
    "scheduledHours": { "weekly": 18, "monthly": 72 },
    "actualHours": { "monthly": 68 },
    "courses": [
      { "name": "Database Management", "class": "BCA Year 2A", "weeklyHours": 6 },
      { "name": "Web Technology", "class": "BCA Year 3A", "weeklyHours": 6 }
    ],
    "assignmentCompletionRate": 92
  }
}
```

---

## 13. Parent Portal Endpoints

### Base Path: `/api/parent`

All endpoints require parent authentication.

---

#### `GET /api/parent/children`

Get list of children enrolled in this college.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "children": [
      {
        "id": "uuid",
        "name": "Ram Sharma",
        "rollNumber": "BCA-2081-001",
        "program": "BCA",
        "year": 1,
        "photo": "/uploads/students/uuid.jpg"
      }
    ]
  }
}
```

#### `GET /api/parent/children/[studentId]/attendance`

**Query Parameters:** `monthBS`, `yearBS`

Same response as `/api/students/[id]/attendance`

#### `GET /api/parent/children/[studentId]/results`

Same response as `/api/students/[id]/results`

#### `GET /api/parent/children/[studentId]/fees`

Same response as `/api/students/[id]/fees`

#### `POST /api/parent/children/[studentId]/fees/pay`

Initiate online fee payment from parent portal.

**Request Body:**
```json
{
  "feeHeads": [{ "feeStructureId": "uuid", "name": "Tuition Fee", "amount": 30000 }],
  "totalAmount": 30000,
  "gateway": "khalti"
}
```

#### `GET /api/parent/notices`

**Query Parameters:** `page`, `limit`, `category`

#### `POST /api/parent/messages`

Send message to class teacher.

**Request Body:**
```json
{
  "recipientId": "teacher-uuid",
  "studentId": "uuid",
  "subject": "Regarding my child's attendance",
  "message": "My child was sick for 3 days. Please consider the medical certificate submitted."
}
```

#### `GET /api/parent/messages`

View message history.

---

## 14. Student Portal Endpoints

### Base Path: `/api/student`

All endpoints require student authentication. Students can only access their own data.

---

#### `GET /api/student/profile`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "student": {
      "id": "uuid",
      "fullNameEn": "Ram Kumar Sharma",
      "rollNumber": "BCA-2081-001",
      "program": "BCA",
      "year": 1,
      "semester": 1,
      "section": "A",
      "photo": "/uploads/students/uuid.jpg",
      "email": "ram@gmail.com",
      "phone": "9812345678",
      "admissionDateBS": "2081-04-25"
    }
  }
}
```

#### `GET /api/student/timetable`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "weeklyTimetable": [
      {
        "day": "Sunday",
        "periods": [
          {
            "period": 1,
            "time": "06:45 - 07:30",
            "course": "Mathematics I",
            "teacher": "Ramesh KC",
            "room": "101"
          }
        ]
      }
    ],
    "holidays": [
      { "dateBS": "2081-06-15", "name": "Dashain Holiday" }
    ]
  }
}
```

#### `GET /api/student/attendance`

**Query Parameters:** `monthBS`, `courseId`

#### `POST /api/student/leave/apply`

Student applies for leave.

**Request:** `multipart/form-data`

**Form Fields:**
```json
{
  "leaveType": "medical",
  "startDateBS": "2081-05-20",
  "endDateBS": "2081-05-22",
  "reason": "Fever"
}
```

**Files:** `document` (medical certificate)

#### `GET /api/student/results`

View all exam results.

#### `GET /api/student/results/[examId]/marksheet`

Download marksheet PDF.

#### `GET /api/student/results/admit-card/[examId]`

Download admit card PDF.

#### `GET /api/student/fees`

Fee ledger view.

#### `POST /api/student/fees/pay`

Initiate online fee payment.

**Request Body:**
```json
{
  "feeHeads": [{ "feeStructureId": "uuid", "amount": 2500 }],
  "totalAmount": 2500,
  "gateway": "esewa"
}
```

#### `GET /api/student/library/issued`

Books currently issued to student.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "issuedBooks": [
      {
        "issueId": "uuid",
        "book": {
          "title": "Introduction to Algorithms",
          "author": "Cormen et al."
        },
        "issueDateBS": "2081-05-01",
        "dueDateBS": "2081-05-15",
        "daysRemaining": 2,
        "fineIfLate": "NPR 5 per day",
        "canRenew": true
      }
    ]
  }
}
```

#### `POST /api/student/library/renew/[issueId]`

Renew book from student portal.

#### `GET /api/student/library/search`

Search library catalog.

#### `GET /api/student/assignments`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "assignments": [
      {
        "id": "uuid",
        "title": "Database Project",
        "course": "Database Management",
        "deadline": "2081-06-01",
        "maxMarks": 20,
        "daysRemaining": 5,
        "submissionStatus": "not_submitted",
        "mySubmission": null
      }
    ],
    "pending": 3,
    "submitted": 8,
    "marked": 6
  }
}
```

#### `POST /api/student/assignments/[id]/submit`

**Request:** `multipart/form-data`

**Form Fields:** `{ "remarks": "My submission" }`

**Files:** `submission`

#### `GET /api/student/materials`

**Query Parameters:** `courseId`, `type`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "materialsByCourse": [
      {
        "course": { "name": "Database Management", "code": "BCA301" },
        "materials": [
          {
            "id": "uuid",
            "title": "Unit 3 - Normalization",
            "type": "note",
            "fileUrl": "/uploads/materials/uuid.pdf",
            "uploadedBy": "Ramesh KC",
            "uploadedAt": "2081-05-10"
          }
        ]
      }
    ]
  }
}
```

#### `GET /api/student/notices`

**Query Parameters:** `page`, `category`

#### `GET /api/student/dashboard`

All-in-one dashboard data.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "attendance": { "thisMonth": { "percentage": 88, "present": 22, "total": 25 } },
    "fees": { "pendingAmount": 5000, "lastPaymentDate": "2081-04-25" },
    "results": { "latestCGPA": 3.12, "lastSemester": "First Semester 2081" },
    "upcomingExams": [
      { "name": "Database Management", "dateBS": "2081-06-15", "time": "07:00 AM" }
    ],
    "pendingAssignments": 3,
    "issuedBooks": 1,
    "latestNotices": [...]
  }
}
```

---

## 15. Transport Management Endpoints

### Base Path: `/api/transport`

---

### 15.1 Routes

#### `GET /api/transport/routes`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "routes": [
      {
        "id": "uuid",
        "routeName": "Route 1 - Bhaktapur",
        "stops": [
          { "order": 1, "name": "Bhaktapur Chowk", "pickupTime": "06:15", "distance": 12 },
          { "order": 2, "name": "Katunje", "pickupTime": "06:25", "distance": 8 },
          { "order": 3, "name": "College Gate", "pickupTime": "06:45", "distance": 0 }
        ],
        "vehicle": { "busNumber": "Ba-1-Kha-1234", "capacity": 45 },
        "driver": { "name": "Hari Bahadur", "phone": "9800000000" },
        "totalStudents": 38,
        "monthlyFee": 1500
      }
    ]
  }
}
```

#### `POST /api/transport/routes`

**Request Body:**
```json
{
  "routeName": "Route 2 - Lalitpur",
  "vehicleId": "uuid",
  "driverId": "staff-uuid",
  "stops": [
    { "order": 1, "name": "Patan Dhoka", "pickupTime": "06:30", "distance": 5 },
    { "order": 2, "name": "Jawalakhel", "pickupTime": "06:40", "distance": 3 }
  ],
  "monthlyFee": 1200
}
```

#### `PUT /api/transport/routes/[id]`
#### `DELETE /api/transport/routes/[id]`

---

### 15.2 Vehicles

#### `GET /api/transport/vehicles`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "vehicles": [
      {
        "id": "uuid",
        "busNumber": "Ba-1-Kha-1234",
        "model": "Tata Starbus",
        "capacity": 45,
        "driver": { "name": "Hari Bahadur", "licenseNumber": "DL-012345", "phone": "9800000001" },
        "fitnessExpiry": "2082-04-01",
        "bluebookExpiry": "2082-01-15",
        "insuranceExpiry": "2082-04-01",
        "lastService": "2081-03-15",
        "status": "active"
      }
    ]
  }
}
```

#### `POST /api/transport/vehicles`

**Request Body:**
```json
{
  "busNumber": "Ba-1-Kha-5678",
  "model": "Ashok Leyland",
  "capacity": 50,
  "driverId": "staff-uuid",
  "fitnessExpiry": "2082-06-01",
  "bluebookExpiry": "2082-06-01",
  "insuranceExpiry": "2082-06-01",
  "purchaseDate": "2075-04-01",
  "purchasePrice": 3500000
}
```

#### `GET /api/transport/vehicles/alerts`

Get vehicles with expiring documents (fitness, insurance, bluebook).

---

### 15.3 Student Transport Assignment

#### `POST /api/transport/students/assign`

**Request Body:**
```json
{
  "studentId": "uuid",
  "routeId": "uuid",
  "stopName": "Bhaktapur Chowk",
  "pickupType": "both",
  "startDateBS": "2081-04-01"
}
```

#### `DELETE /api/transport/students/[studentId]/unassign`

#### `GET /api/transport/routes/[routeId]/students`

---

### 15.4 Transport Attendance

#### `POST /api/transport/attendance`

**Request Body:**
```json
{
  "routeId": "uuid",
  "dateBS": "2081-05-15",
  "type": "morning",
  "attendance": [
    { "studentId": "uuid1", "boarded": true },
    { "studentId": "uuid2", "boarded": false }
  ]
}
```

---

## 16. Hostel Management Endpoints

### Base Path: `/api/hostel`

---

### 16.1 Room Management

#### `GET /api/hostel/rooms`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "summary": {
      "totalRooms": 50,
      "totalBeds": 150,
      "occupied": 120,
      "available": 30
    },
    "rooms": [
      {
        "id": "uuid",
        "roomNumber": "A-101",
        "type": "double",
        "floor": 1,
        "block": "A",
        "capacity": 2,
        "occupied": 2,
        "amenities": ["Attached Bath", "Study Table", "Wardrobe"],
        "monthlyFee": 5000,
        "status": "full"
      }
    ]
  }
}
```

#### `POST /api/hostel/rooms`

**Request Body:**
```json
{
  "roomNumber": "B-201",
  "type": "triple",
  "floor": 2,
  "block": "B",
  "capacity": 3,
  "amenities": ["Shared Bath", "Study Table"],
  "monthlyFee": 4000
}
```

---

### 16.2 Student Allotment

#### `GET /api/hostel/allotments`

**Query Parameters:** `status`, `block`, `page`

#### `POST /api/hostel/allotments`

**Request Body:**
```json
{
  "studentId": "uuid",
  "roomId": "uuid",
  "bedNumber": 1,
  "checkInDateBS": "2081-04-25",
  "academicYearBS": "2081-82",
  "remarks": "Student from Sindhupalchok district"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "allotmentId": "uuid",
    "roomNumber": "A-101",
    "bedNumber": 1,
    "checkInDateBS": "2081-04-25",
    "allotmentLetterUrl": "/api/hostel/allotments/uuid/letter"
  }
}
```

#### `POST /api/hostel/allotments/[id]/checkout`

**Request Body:**
```json
{
  "checkOutDateBS": "2081-09-30",
  "reason": "End of academic year",
  "remarks": "Room handed over in good condition"
}
```

#### `GET /api/hostel/allotments/[id]/letter`

Download allotment letter PDF.

---

### 16.3 Hostel Attendance

#### `POST /api/hostel/attendance`

**Request Body:**
```json
{
  "dateBS": "2081-05-15",
  "type": "night",
  "attendance": [
    { "studentId": "uuid1", "present": true },
    { "studentId": "uuid2", "present": false, "reason": "Weekend out-pass" }
  ]
}
```

#### `POST /api/hostel/outpass`

Student requests out-pass.

**Request Body:**
```json
{
  "studentId": "uuid",
  "fromDateBS": "2081-05-20",
  "toDateBS": "2081-05-22",
  "destination": "Hometown - Sindhupalchok",
  "reason": "Family function",
  "guardianPhone": "9800000000"
}
```

---

### 16.4 Hostel Complaints

#### `POST /api/hostel/complaints`

**Request Body:**
```json
{
  "studentId": "uuid",
  "category": "maintenance",
  "description": "Water tap in bathroom is leaking",
  "priority": "medium"
}
```

#### `GET /api/hostel/complaints`

**Query Parameters:** `status`, `category`, `priority`

#### `PUT /api/hostel/complaints/[id]/resolve`

**Request Body:**
```json
{
  "resolution": "Plumber repaired the tap on 2081-05-16",
  "resolvedBy": "staff-uuid",
  "closedAt": "2081-05-16"
}
```

---

## 17. Notice & Communication Endpoints

### Base Path: `/api/notices` and `/api/communication`

---

### 17.1 Notice Board

#### `GET /api/notices`

**Query Parameters:** `category`, `priority`, `targetRole`, `page`, `limit`, `search`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "notices": [
      {
        "id": "uuid",
        "title": "Examination Form Fill-up Notice",
        "content": "All students of BCA Year 1 are requested to fill the exam form...",
        "category": "exam",
        "priority": "high",
        "targetRoles": ["student", "parent"],
        "targetPrograms": ["BCA"],
        "attachmentUrl": "/uploads/notices/notice_uuid.pdf",
        "publishDateBS": "2081-05-01",
        "expiryDateBS": "2081-05-15",
        "postedBy": "Admin",
        "createdAt": "2081-05-01"
      }
    ],
    "total": 45,
    "page": 1,
    "limit": 10
  }
}
```

#### `POST /api/notices`

**Request:** `multipart/form-data`

**Form Fields:**
```json
{
  "title": "Examination Form Fill-up Notice",
  "content": "All students of BCA Year 1...",
  "category": "exam",
  "priority": "high",
  "targetRoles": ["student", "parent"],
  "targetProgramIds": ["uuid"],
  "targetClassIds": [],
  "publishDateBS": "2081-05-01",
  "expiryDateBS": "2081-05-15",
  "sendSMS": true,
  "sendEmail": false,
  "sendPushNotification": true
}
```

**Files:** `attachment`

**Implementation:**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { AppDataSource } from '@/lib/db/data-source';
import { Notice } from '@/entities/Notice';
import { sendBulkSMS } from '@/lib/sms/sparrow';
import { getTargetRecipients } from '@/lib/utils/notifications';
import { withAuth } from '@/lib/auth/middleware';
import { UserRole } from '@/entities/User';

async function createNotice(request: NextRequest) {
  const formData = await request.formData();
  const user = (request as any).user;

  const attachment = formData.get('attachment') as File | null;
  let attachmentPath = null;

  if (attachment) {
    // Save file to /uploads/notices/
    attachmentPath = await saveFile(attachment, 'notices');
  }

  const noticeData = {
    title: formData.get('title') as string,
    content: formData.get('content') as string,
    category: formData.get('category') as any,
    priority: formData.get('priority') as any,
    targetRoles: JSON.parse(formData.get('targetRoles') as string || '[]'),
    targetPrograms: JSON.parse(formData.get('targetProgramIds') as string || '[]'),
    targetClasses: JSON.parse(formData.get('targetClassIds') as string || '[]'),
    attachmentPath,
    publishDateBS: formData.get('publishDateBS') as string,
    expiryDateBS: formData.get('expiryDateBS') as string || undefined,
    sendSMS: formData.get('sendSMS') === 'true',
    sendEmail: formData.get('sendEmail') === 'true',
    sendPushNotification: formData.get('sendPushNotification') === 'true',
    postedBy: user.userId,
  };

  const dataSource = await AppDataSource.initialize();
  const noticeRepo = dataSource.getRepository(Notice);
  const notice = noticeRepo.create(noticeData);
  await noticeRepo.save(notice);

  // Send SMS if enabled
  if (noticeData.sendSMS) {
    const recipients = await getTargetRecipients(noticeData.targetRoles, noticeData.targetPrograms);
    const phones = recipients.map(r => r.mobile).filter(Boolean);
    await sendBulkSMS(phones, `${noticeData.title}: ${noticeData.content.substring(0, 100)}...`);
  }

  return NextResponse.json({ success: true, data: { notice }, message: 'Notice created and sent' }, { status: 201 });
}

export const GET = withAuth(getNotices, [UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT, UserRole.PARENT]);
export const POST = withAuth(createNotice, [UserRole.SUPER_ADMIN, UserRole.ADMIN]);
```

#### `PUT /api/notices/[id]`
#### `DELETE /api/notices/[id]`

---

### 17.2 SMS Communication

#### `POST /api/communication/sms/bulk`

Send bulk SMS.

**Request Body:**
```json
{
  "recipients": {
    "type": "filter",
    "roles": ["student", "parent"],
    "programIds": ["uuid"],
    "classIds": []
  },
  "message": "Dear Parent/Student, College will remain closed tomorrow due to public holiday.",
  "scheduledAt": null
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "recipientCount": 450,
    "sent": 448,
    "failed": 2,
    "smsBatchId": "uuid"
  }
}
```

**Implementation (src/lib/sms/sparrow.ts):**
```typescript
export interface SMSRecipient {
  mobile: string;
  name?: string;
}

export async function sendSMS(to: string, message: string): Promise<boolean> {
  const response = await fetch('http://api.sparrowsms.com/v2/sms/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      token: process.env.SMS_TOKEN,
      from: process.env.SMS_FROM,
      to,
      text: message,
    })
  });

  const data = await response.json();
  return data.response_code === 200;
}

export async function sendBulkSMS(phones: string[], message: string): Promise<{ sent: number; failed: number }> {
  let sent = 0;
  let failed = 0;

  // Batch in groups of 100 (Sparrow SMS limit)
  const batches = [];
  for (let i = 0; i < phones.length; i += 100) {
    batches.push(phones.slice(i, i + 100));
  }

  for (const batch of batches) {
    const toList = batch.join(',');
    const success = await sendSMS(toList, message);
    if (success) {
      sent += batch.length;
    } else {
      failed += batch.length;
    }
    // Rate limiting
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  return { sent, failed };
}

export async function sendAttendanceSMS(studentId: string, percentage: number, dateBS: string): Promise<void> {
  // Get student and parent phone
  const student = await getStudentById(studentId);
  if (!student) return;

  const parentPhone = student.guardianPhone;
  const message = `Dear Parent, ${student.fullNameEn}'s attendance is ${percentage.toFixed(1)}% as of ${dateBS}. Minimum required: 80%. Please ensure regular attendance.`;

  if (parentPhone) {
    await sendSMS(parentPhone, message);
  }
}
```

#### `GET /api/communication/sms/history`

**Query Parameters:** `startDateBS`, `endDateBS`, `page`

#### `GET /api/communication/sms/balance`

Check remaining SMS credits.

---

### 17.3 Internal Messaging

#### `GET /api/messages`

**Query Parameters:** `page`, `type` (inbox/sent)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "messages": [
      {
        "id": "uuid",
        "from": { "name": "Sita Parent", "role": "parent" },
        "to": { "name": "Ramesh Teacher", "role": "teacher" },
        "subject": "Regarding my child's attendance",
        "preview": "My child was sick for 3 days...",
        "isRead": false,
        "sentAt": "2081-05-10 14:32"
      }
    ],
    "unreadCount": 5
  }
}
```

#### `POST /api/messages`

**Request Body:**
```json
{
  "recipientId": "uuid",
  "subject": "Regarding exam schedule",
  "message": "Dear Sir, I would like to inquire about...",
  "studentReference": "uuid"
}
```

#### `GET /api/messages/[id]`

Mark as read and return full message.

---

## 18. Inventory & Asset Endpoints

### Base Path: `/api/inventory`

---

### 18.1 Asset Register

#### `GET /api/inventory/assets`

**Query Parameters:** `category`, `location`, `custodian`, `status`, `search`, `page`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "assets": [
      {
        "id": "uuid",
        "assetCode": "COMP-001",
        "name": "Dell Laptop",
        "category": "Computer",
        "purchaseDate": "2079-04-01",
        "purchasePrice": 85000,
        "currentValue": 51000,
        "depreciation": "SLM 20%",
        "location": "Computer Lab - Room 201",
        "custodian": "Ramesh KC",
        "warrantyExpiry": "2082-04-01",
        "status": "active",
        "qrCode": "/api/inventory/assets/uuid/qr"
      }
    ],
    "totalAssets": 234,
    "totalValue": 8500000
  }
}
```

#### `POST /api/inventory/assets`

**Request:** `multipart/form-data`

**Form Fields:**
```json
{
  "name": "Epson Projector XGA",
  "category": "AV Equipment",
  "purchaseDateBS": "2081-04-01",
  "purchasePrice": 45000,
  "supplier": "TechNepal Pvt Ltd",
  "invoiceNumber": "TN-2081-1234",
  "warrantyExpiry": "2084-04-01",
  "location": "Classroom 105",
  "custodianId": "staff-uuid",
  "depreciationMethod": "SLM",
  "depreciationRate": 20
}
```

#### `PUT /api/inventory/assets/[id]`
#### `GET /api/inventory/assets/[id]/qr`

#### `PUT /api/inventory/assets/[id]/status`

**Request Body:**
```json
{
  "status": "under_repair",
  "remarks": "Screen flickering - sent to service center",
  "expectedReturnDate": "2081-06-01"
}
```

---

### 18.2 Stock/Inventory

#### `GET /api/inventory/stock`

**Query Parameters:** `category`, `lowStock`, `page`

#### `POST /api/inventory/stock`

Add stock item.

**Request Body:**
```json
{
  "name": "A4 Paper Ream",
  "category": "Stationery",
  "unit": "Ream",
  "currentStock": 100,
  "minimumStock": 20,
  "unitPrice": 850,
  "vendor": "Office Supplies Nepal"
}
```

#### `POST /api/inventory/stock/[id]/stock-in`

**Request Body:**
```json
{
  "quantity": 50,
  "unitPrice": 850,
  "totalAmount": 42500,
  "vendor": "Office Supplies Nepal",
  "invoiceNumber": "INV-2081-567",
  "dateBS": "2081-05-15",
  "remarks": "Monthly stationery purchase"
}
```

#### `POST /api/inventory/stock/[id]/stock-out`

**Request Body:**
```json
{
  "quantity": 10,
  "issuedTo": "Computer Science Department",
  "purpose": "Printing exam papers",
  "dateBS": "2081-05-15",
  "issuedBy": "staff-uuid"
}
```

#### `GET /api/inventory/stock/alerts`

Get low stock alerts.

---

## 19. Reports & Analytics Endpoints

### Base Path: `/api/reports`

---

### 19.1 Academic Reports

#### `GET /api/reports/academic/student-profile/[studentId]`

Complete student profile report (PDF).

#### `GET /api/reports/academic/class-roster`

**Query Parameters:** `classId`, `format` (pdf/excel)

#### `GET /api/reports/academic/attendance/monthly`

**Query Parameters:** `classId`, `monthBS`, `yearBS`, `format`

#### `GET /api/reports/academic/results`

**Query Parameters:** `examId`, `classId`, `format`

#### `GET /api/reports/academic/defaulters`

Attendance defaulters report.

**Query Parameters:** `classId`, `programId`, `threshold`, `format`

#### `GET /api/reports/academic/transcript/[studentId]`

Cumulative academic transcript.

---

### 19.2 Financial Reports

#### `GET /api/reports/financial/daily-collection`

**Query Parameters:** `dateBS`, `format`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "date": "2081-05-15",
    "totalCollection": 125000,
    "breakdown": [
      { "paymentMethod": "cash", "count": 12, "amount": 85000 },
      { "paymentMethod": "esewa", "count": 5, "amount": 30000 },
      { "paymentMethod": "khalti", "count": 2, "amount": 10000 }
    ],
    "feeHeadBreakdown": [
      { "head": "Tuition Fee", "amount": 90000 },
      { "head": "Exam Fee", "amount": 35000 }
    ],
    "collectedBy": [
      { "staffName": "Sita Accountant", "amount": 125000 }
    ]
  }
}
```

#### `GET /api/reports/financial/fee-defaulters`

**Query Parameters:** `programId`, `minBalance`, `format`

#### `GET /api/reports/financial/payroll-summary`

**Query Parameters:** `monthBS`, `yearBS`, `format`

#### `GET /api/reports/financial/income-statement`

**Query Parameters:** `startDateBS`, `endDateBS`, `format`

---

### 19.3 Dashboard Analytics

#### `GET /api/reports/analytics/dashboard`

Comprehensive dashboard data for admin.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "kpis": {
      "totalStudents": 450,
      "totalStaff": 45,
      "todayAttendanceRate": 88.5,
      "monthlyFeeCollection": 1250000,
      "pendingDefaulters": 23,
      "libraryBooksIssued": 12,
      "upcomingExams": 3
    },
    "charts": {
      "monthlyFeeCollection": [
        { "monthBS": "Shrawan", "amount": 980000 },
        { "monthBS": "Bhadra", "amount": 1250000 }
      ],
      "enrollmentByProgram": [
        { "program": "BCA", "count": 120 },
        { "program": "BBS", "count": 180 },
        { "program": "BIM", "count": 90 }
      ],
      "attendanceOverview": {
        "present": 85,
        "absent": 10,
        "leave": 5
      },
      "genderDistribution": {
        "male": 55,
        "female": 44,
        "other": 1
      }
    }
  }
}
```

#### `GET /api/reports/analytics/enrollment-trend`

**Query Parameters:** `years` (number of years)

#### `GET /api/reports/analytics/exam-performance`

**Query Parameters:** `examId`, `programId`

---

## 20. Settings & Configuration Endpoints

### Base Path: `/api/settings`

---

#### `GET /api/settings/general`
#### `PUT /api/settings/general`

**PUT Request Body:**
```json
{
  "defaultLanguage": "np",
  "defaultCalendar": "BS",
  "currency": "NPR",
  "timezone": "Asia/Kathmandu",
  "workingDays": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  "attendanceThreshold": 80,
  "libraryFinePerDay": 5,
  "maxBooksPerStudent": 2,
  "loanPeriodDays": 14
}
```

---

#### `GET /api/settings/grading/[programId]`
#### `PUT /api/settings/grading/[programId]`

**PUT Request Body:**
```json
{
  "gradingSystem": "tu_semester",
  "passMarksPercentage": 40,
  "internalWeightage": 20,
  "externalWeightage": 80,
  "cgpaFormula": "weighted_average",
  "customScale": null
}
```

---

#### `GET /api/settings/fee`
#### `PUT /api/settings/fee`

**PUT Request Body:**
```json
{
  "lateFineDailyRate": 10,
  "receiptPrefix": "2081-82",
  "esewaEnabled": true,
  "esewaMerchantCode": "EPAYTEST",
  "khaltiEnabled": true,
  "connectipsEnabled": false,
  "installmentRules": [
    { "name": "First Installment", "dueDateBS": "2081-05-01", "percentage": 50 },
    { "name": "Second Installment", "dueDateBS": "2081-08-01", "percentage": 50 }
  ]
}
```

---

#### `GET /api/settings/notifications`
#### `PUT /api/settings/notifications`

**PUT Request Body:**
```json
{
  "smsEnabled": true,
  "smsPovider": "sparrow",
  "emailEnabled": true,
  "pushEnabled": true,
  "events": {
    "attendanceAbsent": { "sms": true, "email": false },
    "lowAttendance": { "sms": true, "email": true },
    "feeReminder": { "sms": true, "email": true },
    "resultPublished": { "sms": true, "email": true },
    "admitCardReady": { "sms": true, "email": false },
    "newNotice": { "sms": false, "email": true }
  },
  "templates": {
    "attendanceAbsent": "प्रिय अभिभावक, {studentName} आज {dateBS} मा अनुपस्थित छ।",
    "feeReminder": "Dear {guardianName}, {studentName} has pending fee of NPR {amount}. Please clear by {dueDate}."
  }
}
```

---

#### `POST /api/settings/backup`

Create manual database backup.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "backupFile": "cms-backup-2081-05-15.sql.gz",
    "size": "45.2 MB",
    "downloadUrl": "/api/settings/backup/download/uuid"
  }
}
```

---

#### `GET /api/settings/audit-log`

**Query Parameters:** `userId`, `action`, `startDateBS`, `endDateBS`, `page`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "logs": [
      {
        "id": "uuid",
        "userId": "uuid",
        "userName": "admin001",
        "action": "student.update",
        "resource": "Student: BCA-2081-001",
        "details": "Updated guardian phone number",
        "ipAddress": "192.168.1.100",
        "timestamp": "2081-05-15 14:32:45"
      }
    ],
    "total": 2345,
    "page": 1
  }
}
```

---

## Appendix A: BS Calendar Utility

```typescript
// src/lib/utils/bs-calendar.ts

const BS_MONTHS_DATA: Record<number, number[]> = {
  2081: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2082: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // Add more years as needed
};

export function adToBs(adDate: Date): string {
  // Convert AD date to BS date string
  // Implementation based on standard AD/BS conversion algorithm
  let year = 2000;
  let month = 9;
  let day = 17;  // 2000-09-17 = 2057-06-01 BS (reference point)

  const bsYear = 2057;
  const bsMonth = 6;
  const bsDay = 1;

  // Calculate days difference and convert
  const diffDays = Math.floor((adDate.getTime() - new Date(2000, 8, 17).getTime()) / (1000 * 60 * 60 * 24));
  let remDays = diffDays;
  let resYear = bsYear;
  let resMonth = bsMonth;
  let resDay = bsDay + remDays;

  while (true) {
    const daysInMonth = BS_MONTHS_DATA[resYear]?.[resMonth - 1] || 30;
    if (resDay <= daysInMonth) break;
    resDay -= daysInMonth;
    resMonth++;
    if (resMonth > 12) {
      resMonth = 1;
      resYear++;
    }
  }

  return `${resYear}-${String(resMonth).padStart(2, '0')}-${String(resDay).padStart(2, '0')}`;
}

export function bsToAd(bsDate: string): Date {
  // Convert BS date string to AD Date
  const [bsYear, bsMonth, bsDay] = bsDate.split('-').map(Number);
  // Implementation of reverse conversion
  // ... (full implementation)
  return new Date(); // placeholder
}

export function addDaysBS(bsDate: string, days: number): string {
  const adDate = bsToAd(bsDate);
  adDate.setDate(adDate.getDate() + days);
  return adToBs(adDate);
}

export function formatBSDate(bsDate: string, format: 'full' | 'short' = 'full'): string {
  const months = ['Baishakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin',
                  'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'];
  const [year, month, day] = bsDate.split('-').map(Number);
  if (format === 'full') {
    return `${day} ${months[month - 1]} ${year}`;
  }
  return `${day}/${month}/${year}`;
}
```

---

## Appendix B: API Response Standards

All API endpoints follow these response standards:

```typescript
// Success Response
interface SuccessResponse<T> {
  success: true;
  data: T;
  message?: string;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
  };
}

// Error Response
interface ErrorResponse {
  success: false;
  message: string;
  errors?: { field: string; message: string }[];
  code?: string;
}

// HTTP Status Codes
// 200 - OK (GET, PUT)
// 201 - Created (POST)
// 204 - No Content (DELETE)
// 400 - Bad Request (validation error)
// 401 - Unauthorized (missing/invalid token)
// 403 - Forbidden (insufficient permissions)
// 404 - Not Found
// 409 - Conflict (duplicate data)
// 422 - Unprocessable Entity (business logic error)
// 500 - Internal Server Error
```

---

## Appendix C: Complete Route Summary

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | None | User login |
| POST | `/api/auth/logout` | Bearer | Logout |
| POST | `/api/auth/refresh` | None | Refresh token |
| POST | `/api/auth/otp/send` | None | Send OTP |
| POST | `/api/auth/otp/verify` | None | Verify OTP |
| GET | `/api/admin/users` | Admin | List users |
| POST | `/api/admin/users` | Admin | Create user |
| GET | `/api/admin/users/[id]` | Admin | Get user |
| PUT | `/api/admin/users/[id]` | Admin | Update user |
| DELETE | `/api/admin/users/[id]` | SuperAdmin | Deactivate user |
| POST | `/api/admin/users/bulk-import` | Admin | CSV import |
| GET | `/api/admin/college` | Admin | College profile |
| PUT | `/api/admin/college` | Admin | Update college |
| GET | `/api/admin/academic-years` | Admin | List years |
| POST | `/api/admin/academic-years` | Admin | Create year |
| POST | `/api/admin/academic-years/[id]/promote-students` | Admin | Bulk promote |
| GET | `/api/admin/programs` | Admin | List programs |
| POST | `/api/admin/programs` | Admin | Create program |
| GET | `/api/admin/programs/[id]/courses` | Admin | Program courses |
| POST | `/api/admin/programs/[id]/courses` | Admin | Add course |
| GET | `/api/admission/inquiry` | Admin | List inquiries |
| POST | `/api/admission/inquiry` | Admin | Create inquiry |
| PUT | `/api/admission/inquiry/[id]/status` | Admin | Update status |
| POST | `/api/admission/apply` | None (Public) | Apply online |
| GET | `/api/admission/apply/[id]/status` | None (Public) | Check status |
| GET | `/api/admission/applications` | Admin | All applications |
| PUT | `/api/admission/applications/[id]/verify` | Admin | Verify docs |
| POST | `/api/admission/applications/merit-list` | Admin | Generate merit list |
| POST | `/api/admission/applications/[id]/offer-letter` | Admin | Send offer |
| PUT | `/api/admission/applications/[id]/admit` | Admin | Complete admission |
| GET | `/api/students` | Admin/Teacher | List students |
| POST | `/api/students` | Admin | Create student |
| GET | `/api/students/[id]` | Admin/Teacher/Self | Get student |
| PUT | `/api/students/[id]` | Admin | Update student |
| GET | `/api/students/[id]/id-card` | Admin/Self | ID card PDF |
| GET | `/api/students/[id]/attendance` | Admin/Teacher/Parent/Self | Attendance |
| GET | `/api/students/[id]/results` | Admin/Teacher/Parent/Self | Results |
| GET | `/api/students/[id]/fees` | Admin/Accountant/Parent/Self | Fee ledger |
| POST | `/api/students/[id]/promote` | Admin | Promote student |
| GET | `/api/academics/classes` | Admin/Teacher | List classes |
| POST | `/api/academics/classes` | Admin | Create class |
| GET | `/api/academics/timetable` | All | View timetable |
| POST | `/api/academics/timetable` | Admin | Set timetable |
| POST | `/api/academics/timetable/conflict-check` | Admin | Check conflicts |
| GET | `/api/academics/assignments` | Teacher/Student | List assignments |
| POST | `/api/academics/assignments` | Teacher | Create assignment |
| POST | `/api/academics/assignments/[id]/submit` | Student | Submit assignment |
| GET | `/api/academics/materials` | Teacher/Student | Study materials |
| POST | `/api/academics/materials` | Teacher | Upload material |
| POST | `/api/attendance/daily` | Teacher | Mark attendance |
| GET | `/api/attendance/daily` | Teacher/Admin | View attendance |
| PUT | `/api/attendance/daily/[id]` | Teacher/Admin | Edit attendance |
| POST | `/api/attendance/daily/lock` | Teacher | Lock attendance |
| GET | `/api/attendance/reports/monthly` | Admin/Teacher/Parent | Monthly report |
| GET | `/api/attendance/reports/defaulters` | Admin/Teacher | Defaulters list |
| POST | `/api/attendance/leave/apply` | Student | Apply leave |
| PUT | `/api/attendance/leave/[id]/approve` | Admin/ClassTeacher | Approve leave |
| GET | `/api/exams` | All | List exams |
| POST | `/api/exams` | Admin | Create exam |
| POST | `/api/exams/[id]/publish` | Admin | Publish exam |
| GET | `/api/exams/[id]/admit-cards/eligibility` | Admin | Check eligibility |
| POST | `/api/exams/[id]/admit-cards/generate` | Admin | Generate admit cards |
| GET | `/api/exams/[id]/admit-cards/[studentId]` | Admin/Self | Download admit card |
| POST | `/api/exams/[id]/marks` | Teacher | Enter marks |
| PUT | `/api/exams/[id]/marks/verify` | HOD/Admin | Verify marks |
| POST | `/api/exams/[id]/results/generate` | Admin | Generate results |
| POST | `/api/exams/[id]/results/publish` | Admin | Publish results |
| GET | `/api/exams/[id]/results/marksheet/[studentId]` | Admin/Self | Marksheet PDF |
| GET | `/api/fees/structure` | Admin/Accountant | Fee structure |
| POST | `/api/fees/structure` | Admin | Create fee structure |
| GET | `/api/fees/student/[id]` | Accountant/Student/Parent | Fee ledger |
| POST | `/api/fees/collect` | Accountant | Collect payment |
| GET | `/api/fees/receipts/[id]` | Accountant/Student | Receipt PDF |
| POST | `/api/fees/online/initiate` | Student/Parent | Initiate online pay |
| POST | `/api/fees/payment/esewa/callback` | None (Webhook) | eSewa callback |
| POST | `/api/fees/payment/khalti/callback` | None (Webhook) | Khalti callback |
| GET | `/api/fees/defaulters` | Admin/Accountant | Defaulters list |
| POST | `/api/fees/defaulters/send-reminder` | Accountant | Send reminders |
| GET | `/api/library/catalog` | All | Search catalog |
| POST | `/api/library/catalog` | Librarian | Add book |
| PUT | `/api/library/catalog/[id]` | Librarian | Update book |
| POST | `/api/library/issue` | Librarian | Issue book |
| POST | `/api/library/return` | Librarian | Return book |
| POST | `/api/library/renew` | Librarian/Student | Renew book |
| GET | `/api/library/reports/overdue` | Librarian/Admin | Overdue books |
| GET | `/api/staff` | Admin | List staff |
| POST | `/api/staff` | Admin | Add staff |
| GET | `/api/staff/[id]` | Admin/Self | Staff profile |
| POST | `/api/staff/attendance` | Admin/HR | Mark attendance |
| POST | `/api/staff/leave/apply` | Staff | Apply leave |
| PUT | `/api/staff/leave/[id]/approve` | HOD/Admin | Approve leave |
| GET | `/api/staff/leave/balance/[id]` | Admin/Self | Leave balance |
| POST | `/api/staff/payroll/generate` | Admin/Accountant | Generate payroll |
| POST | `/api/staff/payroll/approve` | Admin/Principal | Approve payroll |
| GET | `/api/transport/routes` | Admin/Transport | List routes |
| POST | `/api/transport/routes` | Admin | Create route |
| GET | `/api/transport/vehicles` | Admin/Transport | List vehicles |
| POST | `/api/transport/vehicles` | Admin | Add vehicle |
| POST | `/api/transport/students/assign` | Admin | Assign student |
| GET | `/api/hostel/rooms` | Admin/Warden | List rooms |
| POST | `/api/hostel/rooms` | Admin | Add room |
| POST | `/api/hostel/allotments` | Warden/Admin | Allot room |
| POST | `/api/hostel/attendance` | Warden | Night attendance |
| GET | `/api/notices` | All | List notices |
| POST | `/api/notices` | Admin | Create notice |
| POST | `/api/communication/sms/bulk` | Admin | Bulk SMS |
| GET | `/api/messages` | All | Inbox |
| POST | `/api/messages` | All | Send message |
| GET | `/api/inventory/assets` | Admin | List assets |
| POST | `/api/inventory/assets` | Admin | Add asset |
| GET | `/api/inventory/stock` | Admin | Stock list |
| POST | `/api/inventory/stock/[id]/stock-in` | Admin | Add stock |
| POST | `/api/inventory/stock/[id]/stock-out` | Admin | Issue stock |
| GET | `/api/reports/analytics/dashboard` | Admin | Dashboard stats |
| GET | `/api/reports/financial/daily-collection` | Accountant/Admin | Daily report |
| GET | `/api/settings/general` | Admin | General settings |
| PUT | `/api/settings/general` | Admin | Update settings |
| POST | `/api/settings/backup` | SuperAdmin | Create backup |
| GET | `/api/settings/audit-log` | Admin | Audit log |

---

*Total Endpoints: ~120+ API routes*  
*Documentation Version: 1.0*  
*Prepared for: Nepal College Management System — Next.js + PostgreSQL + TypeORM*  
*Compatible with: TU, PU, KU, NEB, CTEVT grading systems*  
*Payment Gateways: eSewa, Khalti, ConnectIPS*  
*Calendar: Bikram Sambat (BS) primary, Gregorian (AD) secondary*
