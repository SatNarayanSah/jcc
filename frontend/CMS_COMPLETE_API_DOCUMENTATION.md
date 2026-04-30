# Nepal CMS — Backend API Documentation (Part 1)
## Stack: Next.js 15 (App Router) · PostgreSQL · TypeORM · JWT Auth

> **Base URL:** `/api/v1`  
> **Auth:** Bearer JWT token in `Authorization` header  
> **Skipped:** Hostel & Transport modules (as requested)

---

## 1. AUTHENTICATION

### Entities (TypeORM)
```typescript
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ unique: true }) email: string;
  @Column({ unique: true }) username: string;
  @Column() passwordHash: string;
  @Column({ type: 'enum', enum: ['super-admin','admin','accountant','librarian','teacher','class-teacher','student','parent'] }) role: string;
  @Column({ default: true }) isActive: boolean;
  @Column({ nullable: true }) phoneNumber: string;
  @Column({ nullable: true }) profilePhoto: string;
  @Column({ default: false }) twoFactorEnabled: boolean;
  @Column({ nullable: true }) twoFactorSecret: string;
  @Column({ nullable: true }) lastLoginAt: Date;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}

@Entity('refresh_tokens')
export class RefreshToken {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() token: string;
  @ManyToOne(() => User) user: User;
  @Column() expiresAt: Date;
  @Column({ default: false }) isRevoked: boolean;
  @CreateDateColumn() createdAt: Date;
}
```

### Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/auth/login` | Public | Login with email/username + password |
| POST | `/api/v1/auth/logout` | Auth | Revoke refresh token |
| POST | `/api/v1/auth/refresh` | Public | Refresh access token |
| POST | `/api/v1/auth/forgot-password` | Public | Send password reset OTP via SMS/email |
| POST | `/api/v1/auth/reset-password` | Public | Reset password with OTP |
| POST | `/api/v1/auth/verify-otp` | Public | Verify OTP for 2FA |
| POST | `/api/v1/auth/change-password` | Auth | Change own password |
| GET | `/api/v1/auth/me` | Auth | Get current user profile |

#### POST `/api/v1/auth/login`
```json
// Request
{
  "username": "admin@jcc.edu.np",
  "password": "SecurePass123",
  "role": "super-admin"
}
// Response 200
{
  "accessToken": "eyJhbGci...",
  "refreshToken": "eyJhbGci...",
  "user": { "id": "uuid", "name": "Admin User", "role": "super-admin", "email": "admin@jcc.edu.np" },
  "expiresIn": 900
}
```

#### POST `/api/v1/auth/refresh`
```json
// Request
{ "refreshToken": "eyJhbGci..." }
// Response 200
{ "accessToken": "eyJhbGci...", "expiresIn": 900 }
```

---

## 2. USER MANAGEMENT (Admin Panel)

### Entities
```typescript
@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => User) user: User;
  @Column() action: string;
  @Column({ nullable: true }) targetId: string;
  @Column({ nullable: true }) targetType: string;
  @Column({ type: 'jsonb', nullable: true }) metadata: object;
  @Column({ nullable: true }) ipAddress: string;
  @CreateDateColumn() createdAt: Date;
}
```

### Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/users` | super-admin, admin | List all users (paginated, filterable) |
| POST | `/api/v1/users` | super-admin, admin | Create new user |
| GET | `/api/v1/users/:id` | super-admin, admin | Get user by ID |
| PUT | `/api/v1/users/:id` | super-admin, admin | Update user |
| DELETE | `/api/v1/users/:id` | super-admin | Delete user |
| PATCH | `/api/v1/users/:id/toggle-status` | super-admin, admin | Activate / deactivate user |
| POST | `/api/v1/users/:id/reset-password` | super-admin, admin | Send password reset link |
| POST | `/api/v1/users/bulk-import` | super-admin | Import users via CSV |
| GET | `/api/v1/users/:id/login-history` | super-admin, admin | Login history |
| PATCH | `/api/v1/users/:id/toggle-2fa` | super-admin, admin | Toggle 2FA |
| GET | `/api/v1/audit-logs` | super-admin | System audit log |

#### GET `/api/v1/users` — Query Params
```
?page=1&limit=20&role=teacher&isActive=true&search=ram&departmentId=uuid
```

#### POST `/api/v1/users`
```json
{
  "fullNameEn": "Ram Bahadur Thapa",
  "fullNameNp": "राम बहादुर थापा",
  "email": "ram@jcc.edu.np",
  "phoneNumber": "9841000001",
  "role": "teacher",
  "departmentId": "uuid",
  "username": "ram.thapa",
  "sendWelcomeSMS": true,
  "sendWelcomeEmail": true
}
```

---

## 3. COLLEGE & ACADEMIC YEAR SETTINGS

### Entities
```typescript
@Entity('college_settings')
export class CollegeSettings {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() nameEn: string;
  @Column() nameNp: string;
  @Column({ nullable: true }) logoUrl: string;
  @Column({ type: 'enum', enum: ['TU','PU','KU','NEB','CTEVT','PBU'] }) affiliation: string;
  @Column({ nullable: true }) registrationNumber: string;
  @Column({ nullable: true }) address: string;
  @Column({ nullable: true }) province: string;
  @Column({ nullable: true }) district: string;
  @Column({ nullable: true }) municipality: string;
  @Column({ nullable: true }) wardNo: string;
  @Column({ nullable: true }) phone: string;
  @Column({ nullable: true }) email: string;
  @Column({ nullable: true }) website: string;
  @Column({ nullable: true }) principalName: string;
  @Column({ type: 'jsonb', nullable: true }) workingDays: string[];
  @Column({ type: 'jsonb', nullable: true }) shifts: object;
  @UpdateDateColumn() updatedAt: Date;
}

@Entity('academic_years')
export class AcademicYear {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() nameBS: string;         // e.g. "2081-2082"
  @Column() nameAD: string;
  @Column({ type: 'date' }) startDateBS: string;
  @Column({ type: 'date' }) endDateBS: string;
  @Column({ default: false }) isCurrent: boolean;
  @Column({ type: 'jsonb', nullable: true }) holidays: object[];
  @CreateDateColumn() createdAt: Date;
}

@Entity('semesters')
export class Semester {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => AcademicYear) academicYear: AcademicYear;
  @Column() name: string;            // e.g. "First Semester"
  @Column() number: number;
  @Column({ type: 'date' }) startDate: string;
  @Column({ type: 'date' }) endDate: string;
  @Column({ type: 'enum', enum: ['semester','annual'] }) type: string;
}
```

### Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/settings/college` | Auth | Get college profile |
| PUT | `/api/v1/settings/college` | super-admin, admin | Update college profile |
| POST | `/api/v1/settings/college/logo` | super-admin, admin | Upload college logo |
| GET | `/api/v1/academic-years` | Auth | List all academic years |
| POST | `/api/v1/academic-years` | super-admin, admin | Create academic year |
| PUT | `/api/v1/academic-years/:id` | super-admin, admin | Update academic year |
| PATCH | `/api/v1/academic-years/:id/set-current` | super-admin, admin | Set as current year |
| POST | `/api/v1/academic-years/:id/holidays` | super-admin, admin | Add holiday |
| DELETE | `/api/v1/academic-years/:id/holidays/:holidayId` | super-admin, admin | Remove holiday |
| GET | `/api/v1/semesters` | Auth | List semesters (filter by academicYearId) |
| POST | `/api/v1/semesters` | super-admin, admin | Create semester |
| PUT | `/api/v1/semesters/:id` | super-admin, admin | Update semester |

---

## 4. PROGRAMS & DEPARTMENTS

### Entities
```typescript
@Entity('departments')
export class Department {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;           // e.g. "Faculty of Science"
  @Column({ nullable: true }) code: string;
  @Column({ nullable: true }) hodId: string;
  @Column({ default: true }) isActive: boolean;
}

@Entity('programs')
export class Program {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Department) department: Department;
  @Column() name: string;           // e.g. "BCA", "BBS"
  @Column() code: string;
  @Column({ type: 'enum', enum: ['semester','annual'] }) systemType: string;
  @Column({ type: 'enum', enum: ['TU','PU','KU','NEB','CTEVT','PBU','custom'] }) gradingSystem: string;
  @Column() durationYears: number;
  @Column({ nullable: true }) totalSemesters: number;
  @Column({ nullable: true }) totalCreditHours: number;
  @Column({ default: true }) isActive: boolean;
}

@Entity('courses')
export class Course {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Program) program: Program;
  @Column() name: string;
  @Column() code: string;
  @Column() yearOrSemester: number;
  @Column({ default: 3 }) creditHours: number;
  @Column({ nullable: true }) theoryHours: number;
  @Column({ nullable: true }) practicalHours: number;
  @Column({ default: 100 }) fullMarks: number;
  @Column({ default: 40 }) passMarks: number;
  @Column({ nullable: true }) internalWeightage: number;
  @Column({ nullable: true }) externalWeightage: number;
  @Column({ nullable: true }) syllabusUrl: string;
  @Column({ type: 'enum', enum: ['compulsory','elective'] }) courseType: string;
  @Column({ default: true }) isActive: boolean;
}
```

### Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/departments` | Auth | List all departments |
| POST | `/api/v1/departments` | super-admin, admin | Create department |
| PUT | `/api/v1/departments/:id` | super-admin, admin | Update department |
| DELETE | `/api/v1/departments/:id` | super-admin | Delete department |
| GET | `/api/v1/programs` | Auth | List programs (filter by departmentId) |
| POST | `/api/v1/programs` | super-admin, admin | Create program |
| GET | `/api/v1/programs/:id` | Auth | Get program details |
| PUT | `/api/v1/programs/:id` | super-admin, admin | Update program |
| DELETE | `/api/v1/programs/:id` | super-admin | Delete program |
| GET | `/api/v1/programs/:id/courses` | Auth | List courses for a program |
| POST | `/api/v1/courses` | super-admin, admin | Create course |
| GET | `/api/v1/courses/:id` | Auth | Get course detail |
| PUT | `/api/v1/courses/:id` | super-admin, admin | Update course |
| DELETE | `/api/v1/courses/:id` | super-admin | Delete course |
| POST | `/api/v1/courses/:id/syllabus` | super-admin, admin, teacher | Upload syllabus PDF |

---

## 5. ADMISSION MANAGEMENT

### Entities
```typescript
@Entity('inquiries')
export class Inquiry {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() fullName: string;
  @Column({ nullable: true }) dobBS: string;
  @Column({ nullable: true }) dobAD: Date;
  @Column({ type: 'enum', enum: ['male','female','other'] }) gender: string;
  @Column({ nullable: true }) previousSchool: string;
  @Column({ nullable: true }) seeGpa: number;
  @Column({ nullable: true }) plusTwoGpa: number;
  @Column() desiredProgram: string;
  @Column() phoneNumber: string;
  @Column({ nullable: true }) email: string;
  @Column({ nullable: true }) address: string;
  @Column({ nullable: true }) heardFrom: string;
  @Column({ type: 'enum', enum: ['new','contacted','visited','applied','admitted','rejected'], default: 'new' }) status: string;
  @Column({ nullable: true }) notes: string;
  @ManyToOne(() => User, { nullable: true }) handledBy: User;
  @CreateDateColumn() createdAt: Date;
}

@Entity('applications')
export class Application {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ unique: true }) applicationNo: string;
  @ManyToOne(() => Program) program: Program;
  @ManyToOne(() => AcademicYear) academicYear: AcademicYear;
  @Column() fullNameEn: string;
  @Column({ nullable: true }) fullNameNp: string;
  @Column({ type: 'date' }) dobAD: string;
  @Column({ nullable: true }) dobBS: string;
  @Column({ type: 'enum', enum: ['male','female','other'] }) gender: string;
  @Column() phoneNumber: string;
  @Column({ nullable: true }) email: string;
  @Column({ nullable: true }) address: string;
  @Column({ nullable: true }) citizenshipNo: string;
  @Column({ nullable: true }) seeGpa: number;
  @Column({ nullable: true }) plusTwoGpa: number;
  @Column({ type: 'jsonb', nullable: true }) documents: object;
  @Column({ type: 'enum', enum: ['pending','under-review','merit-listed','entrance-scheduled','offer-sent','admitted','rejected'], default: 'pending' }) status: string;
  @Column({ nullable: true }) rejectionReason: string;
  @Column({ nullable: true }) entranceMarks: number;
  @Column({ nullable: true }) meritRank: number;
  @Column({ nullable: true }) applicationFeeReceiptNo: string;
  @Column({ default: false }) applicationFeePaid: boolean;
  @CreateDateColumn() createdAt: Date;
}

@Entity('enrollments')
export class Enrollment {
  @PrimaryGeneratedColumn('uuid') id: string;
  @OneToOne(() => Application) application: Application;
  @ManyToOne(() => User) student: User;
  @ManyToOne(() => Program) program: Program;
  @ManyToOne(() => AcademicYear) academicYear: AcademicYear;
  @Column({ unique: true }) rollNumber: string;
  @Column({ unique: true }) collegeRegNo: string;
  @Column() currentYear: number;
  @Column({ nullable: true }) currentSemester: number;
  @ManyToOne(() => Section, { nullable: true }) section: Section;
  @Column({ nullable: true }) bloodGroup: string;
  @Column({ nullable: true }) medicalConditions: string;
  @Column({ nullable: true }) emergencyContact: string;
  @Column({ type: 'enum', enum: ['active','inactive','graduated','transferred','expelled'], default: 'active' }) status: string;
  @Column({ nullable: true }) scholarshipId: string;
  @CreateDateColumn() enrolledAt: Date;
}
```

### Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/inquiries` | Public | Submit pre-admission inquiry |
| GET | `/api/v1/inquiries` | super-admin, admin | List all inquiries |
| GET | `/api/v1/inquiries/:id` | super-admin, admin | Get inquiry detail |
| PUT | `/api/v1/inquiries/:id` | super-admin, admin | Update inquiry status |
| POST | `/api/v1/inquiries/bulk-sms` | super-admin, admin | Send bulk SMS to inquiries |
| POST | `/api/v1/applications` | Public | Submit online application |
| GET | `/api/v1/applications` | super-admin, admin | List applications (filter by program, status, date) |
| GET | `/api/v1/applications/:id` | super-admin, admin | Get application detail |
| PUT | `/api/v1/applications/:id/status` | super-admin, admin | Update status (approve/reject) |
| POST | `/api/v1/applications/:id/documents` | Public, admin | Upload document |
| GET | `/api/v1/applications/merit-list` | super-admin, admin | Generate merit list by program |
| POST | `/api/v1/applications/:id/offer-letter` | super-admin, admin | Generate offer letter PDF |
| POST | `/api/v1/enrollments` | super-admin, admin | Convert application to enrollment |
| GET | `/api/v1/enrollments` | super-admin, admin, teacher | List enrollments |
| GET | `/api/v1/enrollments/:id` | Auth | Get enrollment detail |
| PUT | `/api/v1/enrollments/:id` | super-admin, admin | Update enrollment |
| GET | `/api/v1/enrollments/:id/id-card` | super-admin, admin | Generate ID card PDF |
| POST | `/api/v1/enrollments/bulk-id-cards` | super-admin, admin | Bulk ID card generation |

#### POST `/api/v1/applications`
```json
{
  "programId": "uuid",
  "academicYearId": "uuid",
  "fullNameEn": "Sita Sharma",
  "fullNameNp": "सिता शर्मा",
  "dobAD": "2003-05-15",
  "gender": "female",
  "phoneNumber": "9840000002",
  "email": "sita@gmail.com",
  "address": "Kathmandu-10",
  "citizenshipNo": "12-34-56-78901",
  "seeGpa": 3.75,
  "plusTwoGpa": 3.60
}
// Response 201
{ "applicationNo": "APP-2081-0042", "status": "pending", "id": "uuid" }
```

#### PUT `/api/v1/applications/:id/status`
```json
{ "status": "admitted", "rejectionReason": null }
```

#### POST `/api/v1/enrollments`
```json
{
  "applicationId": "uuid",
  "sectionId": "uuid",
  "bloodGroup": "B+",
  "emergencyContact": "9841000003",
  "scholarshipId": null,
  "medicalConditions": "None"
}
// Response 201
{ "rollNumber": "BCA-081-001", "collegeRegNo": "JCC/BCA/081/001", "id": "uuid" }
```

---

## 6. STUDENT MANAGEMENT

### Entities
```typescript
@Entity('student_profiles')
export class StudentProfile {
  @PrimaryGeneratedColumn('uuid') id: string;
  @OneToOne(() => Enrollment) enrollment: Enrollment;
  @OneToOne(() => User) user: User;
  @Column({ nullable: true }) photoUrl: string;
  @Column({ nullable: true }) fatherName: string;
  @Column({ nullable: true }) motherName: string;
  @Column({ nullable: true }) guardianName: string;
  @Column({ nullable: true }) guardianPhone: string;
  @Column({ nullable: true }) guardianRelation: string;
  @Column({ nullable: true }) permanentAddress: string;
  @Column({ nullable: true }) temporaryAddress: string;
  @Column({ nullable: true }) district: string;
  @Column({ nullable: true }) province: string;
  @Column({ nullable: true }) nationality: string;
  @Column({ type: 'jsonb', nullable: true }) previousAcademicRecords: object[];
  @Column({ type: 'jsonb', nullable: true }) uploadedDocuments: object;
  @UpdateDateColumn() updatedAt: Date;
}

@Entity('disciplinary_records')
export class DisciplinaryRecord {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Enrollment) enrollment: Enrollment;
  @Column({ type: 'enum', enum: ['warning','suspension','expulsion','academic-misconduct'] }) type: string;
  @Column() description: string;
  @Column() actionTaken: string;
  @Column({ type: 'date' }) incidentDate: string;
  @ManyToOne(() => User) reportedBy: User;
  @Column({ nullable: true }) parentNotified: boolean;
  @Column({ nullable: true }) appealStatus: string;
  @CreateDateColumn() createdAt: Date;
}
```

### Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/students` | super-admin, admin, teacher, accountant, librarian | List students (paginated) |
| GET | `/api/v1/students/:id` | Auth | Get full student profile |
| PUT | `/api/v1/students/:id` | super-admin, admin | Update student profile |
| POST | `/api/v1/students/:id/photo` | super-admin, admin | Upload student photo |
| GET | `/api/v1/students/:id/attendance-summary` | Auth | Student attendance summary |
| GET | `/api/v1/students/:id/fee-history` | Auth | Student fee history |
| GET | `/api/v1/students/:id/exam-results` | Auth | Student exam results |
| GET | `/api/v1/students/:id/library-history` | Auth | Library borrowing history |
| POST | `/api/v1/students/:id/transfer` | super-admin, admin | Transfer student (section/program) |
| POST | `/api/v1/students/promote` | super-admin, admin | Bulk year/semester promotion |
| PATCH | `/api/v1/students/:id/status` | super-admin, admin | Update student status |
| GET | `/api/v1/students/id-cards` | super-admin, admin | Student ID card list |
| POST | `/api/v1/students/bulk-promote` | super-admin, admin | Bulk promotion with eligibility check |
| GET | `/api/v1/disciplinary-records` | super-admin, admin | All disciplinary records |
| POST | `/api/v1/disciplinary-records` | super-admin, admin, teacher | Log incident |
| GET | `/api/v1/disciplinary-records/:id` | super-admin, admin | Get record detail |
| PUT | `/api/v1/disciplinary-records/:id` | super-admin, admin | Update record |

#### GET `/api/v1/students` — Query Params
```
?page=1&limit=20&programId=uuid&year=1&semester=2&sectionId=uuid&status=active&search=ram
```

#### POST `/api/v1/students/promote`
```json
{
  "academicYearId": "uuid",
  "programId": "uuid",
  "fromYear": 1,
  "toYear": 2,
  "excludeStudentIds": ["uuid1"],
  "requireAttendance": true,
  "requireFeeCleared": true
}
// Response
{
  "promoted": 42,
  "failed": 3,
  "exceptions": [
    { "studentId": "uuid", "reason": "Attendance below 80%" }
  ]
}
```
# Nepal CMS — API Documentation (Part 2)
## Academics · Attendance · Examinations

---

## 7. ACADEMIC MANAGEMENT

### Entities
```typescript
@Entity('sections')
export class Section {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Program) program: Program;
  @ManyToOne(() => AcademicYear) academicYear: AcademicYear;
  @Column() name: string;           // e.g. "BCA Year 1 Section A"
  @Column() year: number;
  @Column({ nullable: true }) semester: number;
  @ManyToOne(() => User, { nullable: true }) classTeacher: User;
  @Column({ default: 60 }) capacity: number;
  @Column({ default: true }) isActive: boolean;
}

@Entity('teacher_course_assignments')
export class TeacherCourseAssignment {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => User) teacher: User;
  @ManyToOne(() => Course) course: Course;
  @ManyToOne(() => Section) section: Section;
  @ManyToOne(() => AcademicYear) academicYear: AcademicYear;
  @Column({ default: true }) isActive: boolean;
  @CreateDateColumn() assignedAt: Date;
}

@Entity('timetable_slots')
export class TimetableSlot {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Section) section: Section;
  @ManyToOne(() => Course) course: Course;
  @ManyToOne(() => User) teacher: User;
  @Column() dayOfWeek: number;      // 0=Sun ... 5=Fri
  @Column({ type: 'time' }) startTime: string;
  @Column({ type: 'time' }) endTime: string;
  @Column({ nullable: true }) room: string;
  @Column({ type: 'enum', enum: ['morning','day','evening'], default: 'day' }) shift: string;
  @Column({ default: true }) isActive: boolean;
}

@Entity('assignments')
export class Assignment {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => TeacherCourseAssignment) assignment: TeacherCourseAssignment;
  @ManyToOne(() => Section) section: Section;
  @ManyToOne(() => Course) course: Course;
  @ManyToOne(() => User) teacher: User;
  @Column() title: string;
  @Column({ nullable: true }) description: string;
  @Column({ type: 'jsonb', nullable: true }) attachments: string[];
  @Column({ type: 'date' }) dueDate: string;
  @Column({ default: 10 }) totalMarks: number;
  @Column({ default: true }) isPublished: boolean;
  @CreateDateColumn() createdAt: Date;
}

@Entity('assignment_submissions')
export class AssignmentSubmission {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Assignment) assignment: Assignment;
  @ManyToOne(() => Enrollment) student: Enrollment;
  @Column({ type: 'jsonb', nullable: true }) files: string[];
  @Column({ nullable: true }) obtainedMarks: number;
  @Column({ nullable: true }) feedback: string;
  @Column({ type: 'enum', enum: ['pending','submitted','graded'], default: 'pending' }) status: string;
  @Column({ nullable: true }) submittedAt: Date;
  @CreateDateColumn() createdAt: Date;
}

@Entity('study_materials')
export class StudyMaterial {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Course) course: Course;
  @ManyToOne(() => Section) section: Section;
  @ManyToOne(() => User) uploadedBy: User;
  @Column() title: string;
  @Column({ nullable: true }) description: string;
  @Column({ type: 'enum', enum: ['notes','slides','video','link','other'] }) type: string;
  @Column({ nullable: true }) fileUrl: string;
  @Column({ nullable: true }) externalLink: string;
  @Column({ nullable: true }) unit: string;
  @Column({ nullable: true }) topic: string;
  @Column({ nullable: true }) unlockDate: Date;
  @CreateDateColumn() createdAt: Date;
}
```

### Endpoints

#### Sections

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/sections` | Auth | List sections (filter by program, year, academicYear) |
| POST | `/api/v1/sections` | super-admin, admin | Create section |
| GET | `/api/v1/sections/:id` | Auth | Get section with students |
| PUT | `/api/v1/sections/:id` | super-admin, admin | Update section |
| DELETE | `/api/v1/sections/:id` | super-admin | Delete section |
| GET | `/api/v1/sections/:id/students` | Auth | List students in section |
| POST | `/api/v1/sections/:id/assign-teacher` | super-admin, admin | Assign class teacher |

#### Teacher-Course Assignments

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/teacher-assignments` | Auth | List assignments (filter by teacherId, sectionId) |
| POST | `/api/v1/teacher-assignments` | super-admin, admin | Assign teacher to course/section |
| DELETE | `/api/v1/teacher-assignments/:id` | super-admin, admin | Remove assignment |
| GET | `/api/v1/teacher-assignments/my-classes` | teacher | Get own assigned classes |

#### Timetable

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/timetable` | Auth | Get timetable (filter by sectionId or teacherId) |
| POST | `/api/v1/timetable` | super-admin, admin | Create timetable slot |
| PUT | `/api/v1/timetable/:id` | super-admin, admin | Update slot |
| DELETE | `/api/v1/timetable/:id` | super-admin, admin | Delete slot |
| GET | `/api/v1/timetable/conflicts` | super-admin, admin | Check for conflicts |
| GET | `/api/v1/timetable/section/:sectionId/export` | Auth | Export timetable PDF |
| POST | `/api/v1/timetable/substitute` | super-admin, admin | Assign substitute teacher |

#### Assignments

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/assignments` | Auth | List assignments (filter by sectionId, courseId, teacherId) |
| POST | `/api/v1/assignments` | teacher, super-admin, admin | Create assignment |
| GET | `/api/v1/assignments/:id` | Auth | Get assignment detail |
| PUT | `/api/v1/assignments/:id` | teacher, super-admin, admin | Update assignment |
| DELETE | `/api/v1/assignments/:id` | teacher, super-admin, admin | Delete assignment |
| POST | `/api/v1/assignments/:id/submit` | student | Submit assignment |
| GET | `/api/v1/assignments/:id/submissions` | teacher, admin | List submissions |
| PUT | `/api/v1/assignments/:id/submissions/:submissionId/grade` | teacher | Grade submission |

#### Study Materials

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/study-materials` | Auth | List materials (filter by courseId, sectionId) |
| POST | `/api/v1/study-materials` | teacher, super-admin, admin | Upload material |
| GET | `/api/v1/study-materials/:id` | Auth | Get material |
| PUT | `/api/v1/study-materials/:id` | teacher, super-admin, admin | Update material |
| DELETE | `/api/v1/study-materials/:id` | teacher, super-admin, admin | Delete material |
| GET | `/api/v1/study-materials/:id/download` | Auth | Download file |

#### Sample Requests

```json
// POST /api/v1/timetable
{
  "sectionId": "uuid",
  "courseId": "uuid",
  "teacherId": "uuid",
  "dayOfWeek": 1,
  "startTime": "10:15",
  "endTime": "11:15",
  "room": "Block A - Room 201",
  "shift": "morning"
}

// POST /api/v1/assignments
{
  "sectionId": "uuid",
  "courseId": "uuid",
  "title": "Database Normalization Report",
  "description": "Write a report on 1NF, 2NF, 3NF with examples.",
  "dueDate": "2081-05-15",
  "totalMarks": 10,
  "attachments": []
}
```

---

## 8. ATTENDANCE MANAGEMENT

### Entities
```typescript
@Entity('attendance_sessions')
export class AttendanceSession {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Section) section: Section;
  @ManyToOne(() => Course, { nullable: true }) course: Course;
  @ManyToOne(() => User) markedBy: User;
  @Column({ type: 'date' }) date: string;
  @Column({ nullable: true }) period: number;
  @Column({ default: false }) isLocked: boolean;
  @CreateDateColumn() createdAt: Date;
}

@Entity('attendance_records')
export class AttendanceRecord {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => AttendanceSession) session: AttendanceSession;
  @ManyToOne(() => Enrollment) student: Enrollment;
  @Column({ type: 'enum', enum: ['present','absent','late','leave'] }) status: string;
  @Column({ nullable: true }) remarks: string;
  @Column({ nullable: true }) editedBy: string;
  @Column({ nullable: true }) editReason: string;
  @UpdateDateColumn() updatedAt: Date;
}

@Entity('leave_applications')
export class LeaveApplication {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Enrollment) student: Enrollment;
  @Column({ type: 'date' }) fromDate: string;
  @Column({ type: 'date' }) toDate: string;
  @Column({ type: 'enum', enum: ['medical','general','family','other'] }) type: string;
  @Column() reason: string;
  @Column({ nullable: true }) documentUrl: string;
  @Column({ type: 'enum', enum: ['pending','approved','rejected'], default: 'pending' }) classTeacherStatus: string;
  @Column({ type: 'enum', enum: ['pending','approved','rejected'], default: 'pending' }) adminStatus: string;
  @ManyToOne(() => User, { nullable: true }) approvedBy: User;
  @CreateDateColumn() createdAt: Date;
}
```

### Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/attendance/sessions` | teacher, super-admin, admin | Create attendance session |
| GET | `/api/v1/attendance/sessions` | Auth | List sessions (filter by section, date, course) |
| GET | `/api/v1/attendance/sessions/:id` | Auth | Get session with records |
| POST | `/api/v1/attendance/sessions/:id/submit` | teacher | Submit attendance records |
| PATCH | `/api/v1/attendance/sessions/:id/lock` | super-admin, admin | Lock attendance |
| PUT | `/api/v1/attendance/records/:id` | super-admin, admin, teacher | Edit single record (with audit) |
| GET | `/api/v1/attendance/student/:enrollmentId` | Auth | Student monthly attendance |
| GET | `/api/v1/attendance/student/:enrollmentId/percentage` | Auth | Attendance % by subject or total |
| GET | `/api/v1/attendance/section/:sectionId/summary` | Auth | Section attendance summary |
| GET | `/api/v1/attendance/defaulters` | super-admin, admin, teacher | Students below threshold % |
| POST | `/api/v1/attendance/defaulters/notify` | super-admin, admin | Send SMS/email to defaulters' parents |
| GET | `/api/v1/attendance/export` | super-admin, admin | Export attendance report (PDF/Excel) |
| POST | `/api/v1/leave-applications` | student | Apply for leave |
| GET | `/api/v1/leave-applications` | super-admin, admin, class-teacher | List leave applications |
| GET | `/api/v1/leave-applications/:id` | Auth | Get leave application |
| PATCH | `/api/v1/leave-applications/:id/class-teacher-action` | class-teacher | Approve/reject (class teacher) |
| PATCH | `/api/v1/leave-applications/:id/admin-action` | super-admin, admin | Approve/reject (admin) |

#### POST `/api/v1/attendance/sessions/:id/submit`
```json
{
  "records": [
    { "enrollmentId": "uuid1", "status": "present" },
    { "enrollmentId": "uuid2", "status": "absent" },
    { "enrollmentId": "uuid3", "status": "late", "remarks": "Arrived 15 mins late" },
    { "enrollmentId": "uuid4", "status": "leave" }
  ]
}
```

#### GET `/api/v1/attendance/defaulters` — Query Params
```
?programId=uuid&year=1&threshold=80&academicYearId=uuid
```
```json
// Response
{
  "data": [
    {
      "studentId": "uuid",
      "name": "Ram Thapa",
      "rollNo": "BCA-081-012",
      "attendancePercent": 72.5,
      "parentPhone": "9841000001",
      "totalDays": 80,
      "presentDays": 58
    }
  ],
  "total": 14
}
```

---

## 9. EXAMINATION & GRADING

### Entities
```typescript
@Entity('exam_events')
export class ExamEvent {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => AcademicYear) academicYear: AcademicYear;
  @ManyToOne(() => Semester, { nullable: true }) semester: Semester;
  @Column() name: string;           // e.g. "First Semester Final Exam 2081"
  @Column({ type: 'enum', enum: ['internal','mid-term','final','back-exam'] }) type: string;
  @Column({ type: 'date' }) startDate: string;
  @Column({ type: 'date' }) endDate: string;
  @Column({ type: 'date', nullable: true }) formFillUpDeadline: string;
  @Column({ nullable: true }) examFee: number;
  @Column({ type: 'enum', enum: ['draft','published','completed'], default: 'draft' }) status: string;
  @CreateDateColumn() createdAt: Date;
}

@Entity('exam_schedules')
export class ExamSchedule {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => ExamEvent) examEvent: ExamEvent;
  @ManyToOne(() => Course) course: Course;
  @ManyToOne(() => Section) section: Section;
  @Column({ type: 'date' }) examDate: string;
  @Column({ type: 'time' }) startTime: string;
  @Column({ type: 'time' }) endTime: string;
  @Column({ nullable: true }) room: string;
  @ManyToOne(() => User, { nullable: true }) supervisor: User;
}

@Entity('exam_forms')
export class ExamForm {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => ExamEvent) examEvent: ExamEvent;
  @ManyToOne(() => Enrollment) student: Enrollment;
  @Column({ default: false }) attendanceEligible: boolean;
  @Column({ default: false }) feeCleared: boolean;
  @Column({ default: false }) formSubmitted: boolean;
  @Column({ nullable: true }) examFeeReceiptNo: string;
  @Column({ default: false }) admitCardGenerated: boolean;
  @Column({ default: false }) admitCardBlocked: boolean;
  @CreateDateColumn() createdAt: Date;
}

@Entity('marks_entries')
export class MarksEntry {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => ExamEvent) examEvent: ExamEvent;
  @ManyToOne(() => Course) course: Course;
  @ManyToOne(() => Enrollment) student: Enrollment;
  @Column({ nullable: true }) internalMarks: number;
  @Column({ nullable: true }) practicalMarks: number;
  @Column({ nullable: true }) externalMarks: number;
  @Column({ nullable: true }) totalMarks: number;
  @Column({ nullable: true }) percentage: number;
  @Column({ nullable: true }) letterGrade: string;
  @Column({ nullable: true }) gradePoint: number;
  @Column({ nullable: true }) creditHours: number;
  @Column({ default: false }) isPassed: boolean;
  @Column({ type: 'enum', enum: ['draft','teacher-submitted','hod-verified','controller-verified','published'], default: 'draft' }) status: string;
  @ManyToOne(() => User, { nullable: true }) enteredBy: User;
  @ManyToOne(() => User, { nullable: true }) verifiedBy: User;
  @UpdateDateColumn() updatedAt: Date;
}

@Entity('results')
export class Result {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => ExamEvent) examEvent: ExamEvent;
  @ManyToOne(() => Enrollment) student: Enrollment;
  @Column({ nullable: true }) cgpa: number;
  @Column({ nullable: true }) gpa: number;
  @Column({ nullable: true }) percentage: number;
  @Column({ nullable: true }) rank: number;
  @Column({ type: 'enum', enum: ['pass','fail','distinction','first-division','second-division'] }) result: string;
  @Column({ default: false }) hasBack: boolean;
  @Column({ type: 'jsonb', nullable: true }) subjectResults: object[];
  @Column({ type: 'enum', enum: ['draft','published'], default: 'draft' }) status: string;
  @CreateDateColumn() createdAt: Date;
}
```

### Endpoints

#### Exam Events & Schedules

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/exam-events` | Auth | List exam events |
| POST | `/api/v1/exam-events` | super-admin, admin | Create exam event |
| GET | `/api/v1/exam-events/:id` | Auth | Get exam event detail |
| PUT | `/api/v1/exam-events/:id` | super-admin, admin | Update exam event |
| PATCH | `/api/v1/exam-events/:id/publish` | super-admin, admin | Publish exam routine |
| GET | `/api/v1/exam-schedules` | Auth | List schedules (filter by examEventId, sectionId) |
| POST | `/api/v1/exam-schedules` | super-admin, admin | Create schedule slot |
| PUT | `/api/v1/exam-schedules/:id` | super-admin, admin | Update schedule |
| GET | `/api/v1/exam-schedules/:id/seating` | super-admin, admin | Generate seating arrangement |

#### Exam Forms & Admit Cards

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/exam-forms/:examEventId/check-eligibility` | super-admin, admin | Check all student eligibilities |
| POST | `/api/v1/exam-forms` | student, admin | Submit exam form |
| GET | `/api/v1/exam-forms` | super-admin, admin | List forms for an exam event |
| GET | `/api/v1/exam-forms/:id` | Auth | Get form status |
| PATCH | `/api/v1/exam-forms/:id/block-admit-card` | super-admin, admin | Block/unblock admit card |
| GET | `/api/v1/exam-forms/:id/admit-card` | Auth | Download admit card PDF |
| POST | `/api/v1/exam-events/:id/bulk-admit-cards` | super-admin, admin | Bulk generate admit cards |

#### Marks Entry

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/marks` | Auth | List marks (filter by examEventId, courseId, sectionId) |
| POST | `/api/v1/marks/bulk` | teacher, super-admin, admin | Bulk marks entry |
| PUT | `/api/v1/marks/:id` | teacher, super-admin, admin | Update single mark entry |
| PATCH | `/api/v1/marks/verify/hod` | super-admin, admin | HOD verification |
| PATCH | `/api/v1/marks/verify/controller` | super-admin, admin | Controller verification |
| PATCH | `/api/v1/marks/lock` | super-admin, admin | Lock marks |

#### Results & Marksheets

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/results/process/:examEventId` | super-admin, admin | Process results (calc grades/CGPA) |
| GET | `/api/v1/results` | Auth | List results (filter by examEventId, enrollmentId) |
| GET | `/api/v1/results/:id` | Auth | Get result detail |
| PATCH | `/api/v1/results/:examEventId/publish` | super-admin, admin | Publish results |
| GET | `/api/v1/results/:examEventId/rank-list` | Auth | Rank list for program |
| GET | `/api/v1/results/:id/marksheet` | Auth | Download marksheet PDF |
| POST | `/api/v1/results/bulk-marksheets` | super-admin, admin | Bulk marksheet generation |
| POST | `/api/v1/results/:examEventId/notify` | super-admin, admin | SMS/email result notification |

#### Sample Requests

```json
// POST /api/v1/marks/bulk
{
  "examEventId": "uuid",
  "courseId": "uuid",
  "sectionId": "uuid",
  "marks": [
    { "enrollmentId": "uuid1", "internalMarks": 18, "practicalMarks": 15, "externalMarks": 52 },
    { "enrollmentId": "uuid2", "internalMarks": 20, "externalMarks": 60 }
  ]
}

// Grade Calculation Logic (TU Semester):
// totalMarks = internal + practical + external
// percentage = (totalMarks / fullMarks) * 100
// letterGrade & gradePoint assigned from grading scale
// CGPA = Σ(gradePoint × creditHours) / ΣcreditHours
```

#### Grading Scale Configuration (Auto-applied by system)
```json
// TU Semester System
{
  "scales": [
    { "min": 90, "max": 100, "grade": "A+", "point": 4.0 },
    { "min": 85, "max": 89, "grade": "A",  "point": 3.7 },
    { "min": 80, "max": 84, "grade": "A-", "point": 3.3 },
    { "min": 75, "max": 79, "grade": "B+", "point": 3.0 },
    { "min": 70, "max": 74, "grade": "B",  "point": 2.7 },
    { "min": 65, "max": 69, "grade": "B-", "point": 2.3 },
    { "min": 60, "max": 64, "grade": "C+", "point": 2.0 },
    { "min": 55, "max": 59, "grade": "C",  "point": 1.7 },
    { "min": 50, "max": 54, "grade": "C-", "point": 1.3 },
    { "min": 45, "max": 49, "grade": "D+", "point": 1.0 },
    { "min": 40, "max": 44, "grade": "D",  "point": 0.7 },
    { "min": 0,  "max": 39, "grade": "NG", "point": 0.0 }
  ],
  "passGrade": "D",
  "passPoint": 0.7
}
```
# Nepal CMS — API Documentation (Part 3)
## Fee & Accounts · Library · Staff/HR

---

## 10. FEE & ACCOUNTS MANAGEMENT

### Entities
```typescript
@Entity('fee_categories')
export class FeeCategory {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;   // e.g. "Tuition Fee", "Exam Fee"
  @Column({ nullable: true }) description: string;
  @Column({ default: true }) isActive: boolean;
}

@Entity('fee_structures')
export class FeeStructure {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Program) program: Program;
  @ManyToOne(() => AcademicYear) academicYear: AcademicYear;
  @Column() year: number;
  @Column({ nullable: true }) semester: number;
  @ManyToOne(() => FeeCategory) category: FeeCategory;
  @Column({ type: 'decimal', precision: 10, scale: 2 }) amount: number;
  @Column({ nullable: true }) dueDate: string;
  @Column({ default: false }) isOptional: boolean;
}

@Entity('student_fee_accounts')
export class StudentFeeAccount {
  @PrimaryGeneratedColumn('uuid') id: string;
  @OneToOne(() => Enrollment) enrollment: Enrollment;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 }) totalDue: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 }) totalPaid: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 }) balance: number;
  @UpdateDateColumn() updatedAt: Date;
}

@Entity('fee_transactions')
export class FeeTransaction {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => StudentFeeAccount) account: StudentFeeAccount;
  @Column({ unique: true }) receiptNo: string;
  @Column({ type: 'decimal', precision: 10, scale: 2 }) amount: number;
  @Column({ type: 'jsonb' }) feeHeads: object[];
  @Column({ type: 'enum', enum: ['cash','cheque','esewa','khalti','connectips','bank-transfer'] }) paymentMode: string;
  @Column({ nullable: true }) transactionRef: string;
  @Column({ nullable: true }) chequeNo: string;
  @Column({ nullable: true }) bankName: string;
  @Column({ type: 'enum', enum: ['pending','completed','failed','refunded'], default: 'completed' }) status: string;
  @ManyToOne(() => User, { nullable: true }) collectedBy: User;
  @Column({ type: 'date' }) dateBS: string;
  @Column({ type: 'date' }) dateAD: string;
  @Column({ nullable: true }) remarks: string;
  @CreateDateColumn() createdAt: Date;
}

@Entity('scholarships')
export class Scholarship {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column({ type: 'enum', enum: ['merit','need-based','sports','cultural','govt','staff-ward','sibling','other'] }) type: string;
  @Column({ nullable: true }) discountPercent: number;
  @Column({ nullable: true }) discountAmount: number;
  @Column({ type: 'jsonb', nullable: true }) eligibilityCriteria: object;
  @Column({ default: true }) isActive: boolean;
}

@Entity('payment_gateways_log')
export class PaymentGatewayLog {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => FeeTransaction, { nullable: true }) transaction: FeeTransaction;
  @Column({ type: 'enum', enum: ['esewa','khalti','connectips'] }) gateway: string;
  @Column() gatewayRefId: string;
  @Column({ type: 'jsonb' }) requestPayload: object;
  @Column({ type: 'jsonb', nullable: true }) responsePayload: object;
  @Column({ type: 'enum', enum: ['initiated','success','failed','cancelled'] }) status: string;
  @CreateDateColumn() createdAt: Date;
}

@Entity('vouchers')
export class Voucher {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ unique: true }) voucherNo: string;
  @Column({ type: 'enum', enum: ['payment','receipt','journal','contra'] }) type: string;
  @Column({ type: 'date' }) dateBS: string;
  @Column({ type: 'date' }) dateAD: string;
  @Column() narration: string;
  @Column({ type: 'decimal', precision: 12, scale: 2 }) amount: number;
  @Column({ type: 'jsonb' }) ledgerEntries: object[];
  @ManyToOne(() => User) createdBy: User;
  @Column({ type: 'enum', enum: ['draft','approved'], default: 'draft' }) status: string;
  @CreateDateColumn() createdAt: Date;
}
```

### Endpoints

#### Fee Structure

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/fee-categories` | Auth | List fee categories |
| POST | `/api/v1/fee-categories` | super-admin, admin, accountant | Create fee category |
| PUT | `/api/v1/fee-categories/:id` | super-admin, admin, accountant | Update category |
| GET | `/api/v1/fee-structures` | Auth | List structures (filter by program, year, academicYear) |
| POST | `/api/v1/fee-structures` | super-admin, admin, accountant | Create fee structure |
| PUT | `/api/v1/fee-structures/:id` | super-admin, admin, accountant | Update structure |
| DELETE | `/api/v1/fee-structures/:id` | super-admin, admin | Delete structure |
| POST | `/api/v1/fee-structures/apply-to-students` | super-admin, admin, accountant | Apply structure to enrolled students |

#### Student Fee Accounts

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/fee-accounts` | super-admin, admin, accountant | List all student fee accounts |
| GET | `/api/v1/fee-accounts/:enrollmentId` | Auth | Get student's fee ledger |
| GET | `/api/v1/fee-accounts/defaulters` | super-admin, admin, accountant | Fee defaulter list |
| POST | `/api/v1/fee-accounts/bulk-apply-fine` | super-admin, admin, accountant | Apply late fee fine to defaulters |

#### Fee Collection

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/fee-transactions` | super-admin, admin, accountant | Collect fee (cash/offline) |
| GET | `/api/v1/fee-transactions` | super-admin, admin, accountant | List transactions |
| GET | `/api/v1/fee-transactions/:id` | Auth | Get transaction detail |
| GET | `/api/v1/fee-transactions/:id/receipt` | Auth | Download receipt PDF |
| GET | `/api/v1/fee-transactions/daily-report` | super-admin, admin, accountant | Daily collection report |
| POST | `/api/v1/fee-transactions/send-reminders` | super-admin, admin, accountant | SMS/email reminders to defaulters |
| POST | `/api/v1/fee-transactions/:id/waiver` | super-admin | Apply waiver with approval |

#### Online Payment (Gateway Integration)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/payments/initiate` | student, parent | Initiate online payment (eSewa/Khalti) |
| POST | `/api/v1/payments/esewa/verify` | Public (Webhook) | eSewa payment verification |
| POST | `/api/v1/payments/khalti/verify` | Public (Webhook) | Khalti payment verification |
| POST | `/api/v1/payments/connectips/verify` | Public (Webhook) | ConnectIPS verification |
| GET | `/api/v1/payments/history/:enrollmentId` | Auth | Payment history |

#### Scholarships

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/scholarships` | Auth | List scholarships |
| POST | `/api/v1/scholarships` | super-admin, admin | Create scholarship |
| PUT | `/api/v1/scholarships/:id` | super-admin, admin | Update scholarship |
| POST | `/api/v1/scholarships/:id/apply` | student | Apply for scholarship |
| GET | `/api/v1/scholarships/applications` | super-admin, admin, accountant | List scholarship applications |
| PATCH | `/api/v1/scholarships/applications/:id/approve` | super-admin, admin | Approve scholarship |

#### Vouchers & Ledger

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/vouchers` | super-admin, admin, accountant | List vouchers |
| POST | `/api/v1/vouchers` | super-admin, admin, accountant | Create voucher |
| GET | `/api/v1/vouchers/:id` | super-admin, admin, accountant | Get voucher |
| PATCH | `/api/v1/vouchers/:id/approve` | super-admin, admin | Approve voucher |
| GET | `/api/v1/ledger/daily-cash-book` | super-admin, admin, accountant | Daily cash book |
| GET | `/api/v1/ledger/trial-balance` | super-admin, admin, accountant | Trial balance |
| GET | `/api/v1/ledger/balance-sheet` | super-admin, admin, accountant | Balance sheet |
| GET | `/api/v1/ledger/income-statement` | super-admin, admin, accountant | Income & Expense |

#### Sample Requests

```json
// POST /api/v1/fee-transactions (cash collection at counter)
{
  "enrollmentId": "uuid",
  "paymentMode": "cash",
  "feeHeads": [
    { "feeCategoryId": "uuid", "amount": 25000, "label": "Tuition Fee" },
    { "feeCategoryId": "uuid2", "amount": 2000, "label": "Exam Fee" }
  ],
  "remarks": "Collected by front desk",
  "dateBS": "2081-05-01"
}
// Response 201
{ "receiptNo": "JCC-2081/082-00145", "totalAmount": 27000, "receiptUrl": "/api/v1/fee-transactions/uuid/receipt" }

// POST /api/v1/payments/initiate (online)
{
  "enrollmentId": "uuid",
  "gateway": "esewa",
  "feeHeads": [
    { "feeCategoryId": "uuid", "amount": 15000 }
  ],
  "returnUrl": "https://jcc.edu.np/payment/success",
  "cancelUrl": "https://jcc.edu.np/payment/cancel"
}
// Response 200
{ "redirectUrl": "https://rc-epay.esewa.com.np/...", "transactionId": "uuid", "amount": 15000 }
```

---

## 11. LIBRARY MANAGEMENT

### Entities
```typescript
@Entity('books')
export class Book {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() title: string;
  @Column() author: string;
  @Column({ nullable: true }) publisher: string;
  @Column({ nullable: true }) isbn: string;
  @Column({ nullable: true }) edition: string;
  @Column({ nullable: true }) publicationYear: number;
  @Column({ nullable: true }) category: string;
  @Column({ nullable: true }) deweyClass: string;
  @Column({ type: 'enum', enum: ['nepali','english','both'] }) language: string;
  @Column({ default: 1 }) totalCopies: number;
  @Column({ default: 1 }) availableCopies: number;
  @Column({ nullable: true }) shelfLocation: string;
  @Column({ nullable: true }) accessionNo: string;
  @Column({ nullable: true }) coverImageUrl: string;
  @Column({ nullable: true }) qrCode: string;
  @Column({ default: true }) isActive: boolean;
  @CreateDateColumn() addedAt: Date;
}

@Entity('library_members')
export class LibraryMember {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => User) user: User;
  @Column({ type: 'enum', enum: ['student','teacher','staff'] }) memberType: string;
  @Column({ default: 2 }) maxBooksAllowed: number;
  @Column({ default: 14 }) loanPeriodDays: number;
  @Column({ default: true }) isActive: boolean;
  @Column({ default: false }) isSuspended: boolean;
  @Column({ nullable: true }) suspensionReason: string;
  @CreateDateColumn() createdAt: Date;
}

@Entity('book_issues')
export class BookIssue {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Book) book: Book;
  @ManyToOne(() => LibraryMember) member: LibraryMember;
  @ManyToOne(() => User) issuedBy: User;
  @Column({ type: 'date' }) issueDate: string;
  @Column({ type: 'date' }) dueDate: string;
  @Column({ type: 'date', nullable: true }) returnDate: string;
  @ManyToOne(() => User, { nullable: true }) returnedTo: User;
  @Column({ type: 'enum', enum: ['issued','returned','overdue','lost'], default: 'issued' }) status: string;
  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 }) fine: number;
  @Column({ default: false }) finePaid: boolean;
  @Column({ nullable: true }) fineReceiptNo: string;
  @CreateDateColumn() createdAt: Date;
}
```

### Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/books` | Auth | Search catalog (title, author, isbn, category) |
| POST | `/api/v1/books` | super-admin, librarian | Add book |
| GET | `/api/v1/books/:id` | Auth | Get book detail |
| PUT | `/api/v1/books/:id` | super-admin, librarian | Update book |
| DELETE | `/api/v1/books/:id` | super-admin, librarian | Delete book |
| GET | `/api/v1/books/:id/qr` | super-admin, librarian | Get/generate QR code |
| GET | `/api/v1/books/low-stock` | super-admin, librarian | Books with 0 copies |
| GET | `/api/v1/library-members` | super-admin, librarian | List all members |
| GET | `/api/v1/library-members/:id` | Auth | Get member profile + issued books |
| PATCH | `/api/v1/library-members/:id/suspend` | super-admin, librarian | Suspend/unsuspend |
| POST | `/api/v1/book-issues` | super-admin, librarian | Issue book |
| GET | `/api/v1/book-issues` | super-admin, librarian | List issues (filter by status, memberId, date) |
| GET | `/api/v1/book-issues/:id` | Auth | Get issue detail |
| PATCH | `/api/v1/book-issues/:id/return` | super-admin, librarian | Process return + auto-calculate fine |
| PATCH | `/api/v1/book-issues/:id/renew` | super-admin, librarian | Renew loan |
| GET | `/api/v1/book-issues/overdue` | super-admin, librarian | All overdue books |
| POST | `/api/v1/book-issues/overdue/notify` | super-admin, librarian | Send overdue SMS |
| POST | `/api/v1/book-issues/:id/collect-fine` | super-admin, librarian | Collect and receipt fine |
| GET | `/api/v1/library/reports/most-issued` | super-admin, librarian | Most borrowed books |
| GET | `/api/v1/library/reports/fine-collection` | super-admin, librarian | Fine collection summary |
| GET | `/api/v1/library/reports/member-activity` | super-admin, librarian | Member activity |

#### POST `/api/v1/book-issues`
```json
{
  "bookId": "uuid",
  "memberId": "uuid",
  "issueDate": "2081-05-01",
  "loanDays": 14
}
// Response 201
{
  "id": "uuid",
  "dueDate": "2081-05-15",
  "book": { "title": "Database Systems", "accessionNo": "ACC-0042" },
  "member": { "name": "Ram Thapa", "memberType": "student" }
}
```

#### PATCH `/api/v1/book-issues/:id/return`
```json
{ "returnDate": "2081-05-18" }
// Response
{
  "daysOverdue": 3,
  "fine": 30,
  "finePerDay": 10,
  "message": "Book returned with fine. Collect NPR 30."
}
```

---

## 12. STAFF / HR MANAGEMENT

### Entities
```typescript
@Entity('staff_profiles')
export class StaffProfile {
  @PrimaryGeneratedColumn('uuid') id: string;
  @OneToOne(() => User) user: User;
  @ManyToOne(() => Department) department: Department;
  @Column() designation: string;   // Lecturer, Asst. Prof, HOD, etc.
  @Column({ type: 'enum', enum: ['permanent','temporary','part-time','contract'] }) employmentType: string;
  @Column({ type: 'date' }) joiningDate: string;
  @Column({ nullable: true }) contractEndDate: string;
  @Column({ nullable: true }) panNumber: string;
  @Column({ nullable: true }) epfNumber: string;
  @Column({ nullable: true }) citNumber: string;
  @Column({ nullable: true }) bankAccountNo: string;
  @Column({ nullable: true }) bankName: string;
  @Column({ nullable: true }) bankBranch: string;
  @Column({ nullable: true }) teachingLicenseNo: string;
  @Column({ type: 'jsonb', nullable: true }) qualifications: object[];
  @Column({ type: 'jsonb', nullable: true }) documents: object;
  @Column({ nullable: true }) bloodGroup: string;
  @Column({ nullable: true }) photoUrl: string;
  @Column({ default: true }) isActive: boolean;
}

@Entity('staff_leave_balances')
export class StaffLeaveBalance {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => StaffProfile) staff: StaffProfile;
  @ManyToOne(() => AcademicYear) academicYear: AcademicYear;
  @Column({ default: 18 }) annualLeave: number;
  @Column({ default: 12 }) sickLeave: number;
  @Column({ default: 12 }) casualLeave: number;
  @Column({ default: 0 }) usedAnnual: number;
  @Column({ default: 0 }) usedSick: number;
  @Column({ default: 0 }) usedCasual: number;
}

@Entity('staff_leave_applications')
export class StaffLeaveApplication {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => StaffProfile) staff: StaffProfile;
  @Column({ type: 'date' }) fromDate: string;
  @Column({ type: 'date' }) toDate: string;
  @Column({ type: 'enum', enum: ['annual','sick','casual','maternity','paternity','unpaid','study'] }) leaveType: string;
  @Column() reason: string;
  @Column({ nullable: true }) documentUrl: string;
  @Column({ nullable: true }) substituteTeacherId: string;
  @Column({ type: 'enum', enum: ['pending','hod-approved','hod-rejected','admin-approved','admin-rejected'], default: 'pending' }) status: string;
  @CreateDateColumn() createdAt: Date;
}

@Entity('staff_attendances')
export class StaffAttendance {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => StaffProfile) staff: StaffProfile;
  @Column({ type: 'date' }) date: string;
  @Column({ type: 'enum', enum: ['present','absent','late','half-day','leave','holiday'] }) status: string;
  @Column({ type: 'time', nullable: true }) checkIn: string;
  @Column({ type: 'time', nullable: true }) checkOut: string;
  @Column({ nullable: true }) remarks: string;
}

@Entity('salary_structures')
export class SalaryStructure {
  @PrimaryGeneratedColumn('uuid') id: string;
  @OneToOne(() => StaffProfile) staff: StaffProfile;
  @Column({ type: 'decimal', precision: 10, scale: 2 }) basicSalary: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 }) hra: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 }) transportAllowance: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 }) medicalAllowance: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 }) da: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 }) gradePay: number;
  @Column({ default: 10 }) epfPercent: number;
  @Column({ default: false }) citApplicable: boolean;
  @UpdateDateColumn() updatedAt: Date;
}

@Entity('payroll_records')
export class PayrollRecord {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => StaffProfile) staff: StaffProfile;
  @ManyToOne(() => AcademicYear) academicYear: AcademicYear;
  @Column() monthBS: string;        // e.g. "Bhadra-2081"
  @Column({ type: 'decimal', precision: 10, scale: 2 }) grossSalary: number;
  @Column({ type: 'decimal', precision: 10, scale: 2 }) epfDeduction: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 }) citDeduction: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 }) incomeTax: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 }) loanDeduction: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 }) lwpDeduction: number;
  @Column({ type: 'decimal', precision: 10, scale: 2 }) netSalary: number;
  @Column({ type: 'decimal', precision: 10, scale: 2 }) employerEpf: number;
  @Column({ type: 'enum', enum: ['draft','verified','approved','paid'], default: 'draft' }) status: string;
  @Column({ nullable: true }) paymentDate: string;
  @CreateDateColumn() createdAt: Date;
}
```

### Endpoints

#### Staff Profiles

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/staff` | Auth | List all staff (paginated) |
| POST | `/api/v1/staff` | super-admin, admin | Create staff profile |
| GET | `/api/v1/staff/:id` | Auth | Get staff detail |
| PUT | `/api/v1/staff/:id` | super-admin, admin | Update staff profile |
| PATCH | `/api/v1/staff/:id/status` | super-admin, admin | Activate/deactivate staff |
| POST | `/api/v1/staff/:id/photo` | super-admin, admin | Upload staff photo |
| POST | `/api/v1/staff/:id/documents` | super-admin, admin | Upload staff documents |
| GET | `/api/v1/staff/:id/id-card` | super-admin, admin | Generate staff ID card PDF |
| GET | `/api/v1/staff/:id/timetable` | Auth | Get teacher timetable |

#### Staff Attendance

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/staff/attendance/bulk` | super-admin, admin | Mark bulk staff attendance |
| GET | `/api/v1/staff/attendance` | super-admin, admin | List staff attendance |
| GET | `/api/v1/staff/:id/attendance-summary` | Auth | Monthly attendance summary |
| PUT | `/api/v1/staff/attendance/:id` | super-admin, admin | Edit attendance record |

#### Leave Management (Staff)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/staff/leave` | teacher, staff | Apply for leave |
| GET | `/api/v1/staff/leave` | super-admin, admin | All leave applications |
| GET | `/api/v1/staff/leave/my` | teacher, staff | Own leave applications |
| GET | `/api/v1/staff/leave/:id` | Auth | Get leave detail |
| PATCH | `/api/v1/staff/leave/:id/hod-action` | super-admin, admin | HOD approval |
| PATCH | `/api/v1/staff/leave/:id/admin-action` | super-admin, admin | Admin approval |
| GET | `/api/v1/staff/leave/calendar` | Auth | Leave calendar (who is on leave today) |
| GET | `/api/v1/staff/:id/leave-balance` | Auth | Staff leave balance |

#### Salary & Payroll

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/salary-structures` | super-admin, admin, accountant | List salary structures |
| POST | `/api/v1/salary-structures` | super-admin, admin | Create salary structure |
| PUT | `/api/v1/salary-structures/:staffId` | super-admin, admin | Update salary structure |
| POST | `/api/v1/payroll/generate` | super-admin, admin, accountant | Generate monthly payroll |
| GET | `/api/v1/payroll` | super-admin, admin, accountant | List payroll records |
| GET | `/api/v1/payroll/:id` | Auth | Get payroll record |
| PATCH | `/api/v1/payroll/:id/verify` | super-admin, admin, accountant | Verify payroll |
| PATCH | `/api/v1/payroll/:id/approve` | super-admin, admin | Approve payroll |
| POST | `/api/v1/payroll/bulk-approve` | super-admin, admin | Bulk approve for the month |
| GET | `/api/v1/payroll/:id/slip` | Auth | Download salary slip PDF |
| GET | `/api/v1/payroll/bank-transfer-file` | super-admin, admin, accountant | Export bank transfer CSV |
| GET | `/api/v1/payroll/epf-challan/:month` | super-admin, admin, accountant | EPF/SSF deposit challan |

#### Teacher Performance

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/staff/:id/workload` | Auth | Teaching hours vs. scheduled |
| POST | `/api/v1/staff/:id/performance-review` | super-admin, admin | Add performance review |
| GET | `/api/v1/staff/:id/performance-reviews` | super-admin, admin | List performance reviews |

#### Sample Requests

```json
// POST /api/v1/payroll/generate
{
  "academicYearId": "uuid",
  "monthBS": "Bhadra-2081",
  "includeStaffIds": [],   // empty = all active staff
  "lwpDays": {
    "staffUuid1": 2,
    "staffUuid2": 0
  }
}
// Response
{
  "generated": 85,
  "totalGross": 4250000,
  "totalNet": 3750000,
  "totalEPF": 425000
}

// GET /api/v1/payroll/bank-transfer-file?monthBS=Bhadra-2081
// Returns CSV: StaffName, BankAccount, BankName, NetAmount
```
# Nepal CMS — API Documentation (Part 4)
## Notice & Communication · Inventory · Reports · Settings · Portals

---

## 13. NOTICE & COMMUNICATION

### Entities
```typescript
@Entity('notices')
export class Notice {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => User) createdBy: User;
  @Column() title: string;
  @Column({ type: 'text' }) content: string;
  @Column({ type: 'enum', enum: ['academic','exam','fee','event','holiday','general','urgent'] }) category: string;
  @Column({ type: 'enum', enum: ['urgent','normal','info'], default: 'normal' }) priority: string;
  @Column({ type: 'jsonb', nullable: true }) targetRoles: string[];
  @Column({ nullable: true }) targetProgramId: string;
  @Column({ nullable: true }) targetSectionId: string;
  @Column({ type: 'jsonb', nullable: true }) attachments: string[];
  @Column({ type: 'date' }) publishDate: string;
  @Column({ type: 'date', nullable: true }) expiryDate: string;
  @Column({ default: false }) sendSMS: boolean;
  @Column({ default: false }) sendEmail: boolean;
  @Column({ default: false }) sendPush: boolean;
  @Column({ type: 'enum', enum: ['draft','published','archived'], default: 'draft' }) status: string;
  @CreateDateColumn() createdAt: Date;
}

@Entity('messages')
export class Message {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => User) sender: User;
  @ManyToOne(() => User) receiver: User;
  @Column({ type: 'text' }) content: string;
  @Column({ nullable: true }) fileUrl: string;
  @Column({ default: false }) isRead: boolean;
  @Column({ nullable: true }) readAt: Date;
  @CreateDateColumn() createdAt: Date;
}

@Entity('sms_logs')
export class SmsLog {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() phoneNumber: string;
  @Column({ type: 'text' }) message: string;
  @Column({ type: 'enum', enum: ['sparrow','aakash','sushilsanchar'] }) gateway: string;
  @Column({ type: 'enum', enum: ['queued','sent','failed'] }) status: string;
  @Column({ nullable: true }) gatewayRef: string;
  @Column({ nullable: true }) triggeredBy: string;
  @CreateDateColumn() createdAt: Date;
}

@Entity('events')
export class CollegeEvent {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => User) createdBy: User;
  @Column() title: string;
  @Column({ type: 'text', nullable: true }) description: string;
  @Column({ type: 'enum', enum: ['sports','cultural','seminar','workshop','exam','holiday','other'] }) type: string;
  @Column({ type: 'date' }) startDate: string;
  @Column({ type: 'date' }) endDate: string;
  @Column({ nullable: true }) venue: string;
  @Column({ nullable: true }) budget: number;
  @Column({ type: 'jsonb', nullable: true }) gallery: string[];
  @Column({ default: false }) certificateEnabled: boolean;
  @CreateDateColumn() createdAt: Date;
}
```

### Endpoints

#### Notices

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/notices` | Auth | List notices (filter by category, role, status) |
| POST | `/api/v1/notices` | super-admin, admin, teacher | Create notice |
| GET | `/api/v1/notices/:id` | Auth | Get notice detail |
| PUT | `/api/v1/notices/:id` | super-admin, admin | Update notice |
| DELETE | `/api/v1/notices/:id` | super-admin, admin | Delete notice |
| PATCH | `/api/v1/notices/:id/publish` | super-admin, admin | Publish notice |
| POST | `/api/v1/notices/:id/attachments` | super-admin, admin | Upload attachment |

#### SMS / Email

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/sms/send` | super-admin, admin | Send bulk SMS |
| POST | `/api/v1/sms/send-template` | super-admin, admin | Send template-based SMS |
| GET | `/api/v1/sms/logs` | super-admin, admin | SMS send history |
| GET | `/api/v1/sms/balance` | super-admin, admin | Check SMS credit balance |
| POST | `/api/v1/email/send` | super-admin, admin | Send bulk email |
| GET | `/api/v1/email/logs` | super-admin, admin | Email send history |

#### Messaging

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/messages` | Auth | List conversations |
| POST | `/api/v1/messages` | Auth | Send message |
| GET | `/api/v1/messages/:userId` | Auth | Get conversation with user |
| PATCH | `/api/v1/messages/:id/read` | Auth | Mark as read |

#### Events

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/events` | Auth | List events |
| POST | `/api/v1/events` | super-admin, admin | Create event |
| GET | `/api/v1/events/:id` | Auth | Get event detail |
| PUT | `/api/v1/events/:id` | super-admin, admin | Update event |
| DELETE | `/api/v1/events/:id` | super-admin, admin | Delete event |
| POST | `/api/v1/events/:id/gallery` | super-admin, admin | Upload event photos |
| GET | `/api/v1/events/:id/certificate` | Auth | Download participation certificate |

```json
// POST /api/v1/notices
{
  "title": "Examination Routine — First Semester 2081",
  "content": "The examination routine for...",
  "category": "exam",
  "priority": "urgent",
  "targetRoles": ["student","parent"],
  "targetProgramId": "uuid",
  "publishDate": "2081-05-10",
  "expiryDate": "2081-06-01",
  "sendSMS": true,
  "sendEmail": true
}

// POST /api/v1/sms/send
{
  "recipients": { "type": "program", "programId": "uuid", "year": 1 },
  "message": "Dear {name}, your exam starts on {date}. Carry your admit card.",
  "gateway": "sparrow"
}
```

---

## 14. INVENTORY & ASSET MANAGEMENT

### Entities
```typescript
@Entity('assets')
export class Asset {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ unique: true }) assetCode: string;
  @Column() name: string;
  @Column({ type: 'enum', enum: ['computer','projector','furniture','lab-equipment','vehicle','book','other'] }) category: string;
  @Column({ type: 'date' }) purchaseDate: string;
  @Column({ type: 'decimal', precision: 12, scale: 2 }) purchasePrice: number;
  @Column({ nullable: true }) supplier: string;
  @Column({ nullable: true }) warrantyExpiry: string;
  @Column({ nullable: true }) location: string;
  @Column({ nullable: true }) custodianId: string;
  @Column({ type: 'enum', enum: ['active','under-repair','disposed','written-off'], default: 'active' }) status: string;
  @Column({ type: 'enum', enum: ['straight-line','wdv'] }) depreciationMethod: string;
  @Column({ nullable: true }) depreciationRate: number;
  @Column({ nullable: true }) qrCode: string;
  @CreateDateColumn() createdAt: Date;
}

@Entity('inventory_items')
export class InventoryItem {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column({ nullable: true }) category: string;
  @Column() unit: string;
  @Column({ default: 0 }) currentStock: number;
  @Column({ default: 10 }) minimumStock: number;
  @Column({ nullable: true }) vendorName: string;
  @Column({ nullable: true }) vendorContact: string;
  @UpdateDateColumn() updatedAt: Date;
}

@Entity('stock_transactions')
export class StockTransaction {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => InventoryItem) item: InventoryItem;
  @Column({ type: 'enum', enum: ['in','out'] }) type: string;
  @Column() quantity: number;
  @Column({ nullable: true }) purpose: string;
  @Column({ nullable: true }) issuedToDepartment: string;
  @ManyToOne(() => User) doneBy: User;
  @Column({ type: 'date' }) date: string;
  @CreateDateColumn() createdAt: Date;
}
```

### Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/assets` | Auth | List assets (filter by category, status, location) |
| POST | `/api/v1/assets` | super-admin, admin | Add asset |
| GET | `/api/v1/assets/:id` | Auth | Get asset detail |
| PUT | `/api/v1/assets/:id` | super-admin, admin | Update asset |
| PATCH | `/api/v1/assets/:id/status` | super-admin, admin | Change status |
| GET | `/api/v1/assets/:id/depreciation` | super-admin, admin, accountant | Calculate depreciation |
| GET | `/api/v1/assets/:id/qr` | super-admin, admin | Get QR code label |
| GET | `/api/v1/inventory-items` | Auth | List inventory items |
| POST | `/api/v1/inventory-items` | super-admin, admin | Add item |
| PUT | `/api/v1/inventory-items/:id` | super-admin, admin | Update item |
| GET | `/api/v1/inventory-items/low-stock` | super-admin, admin | Items below minimum stock |
| POST | `/api/v1/stock-transactions` | super-admin, admin | Record stock-in or stock-out |
| GET | `/api/v1/stock-transactions` | super-admin, admin | List stock transactions |
| GET | `/api/v1/stock-transactions/report` | super-admin, admin | Stock audit report |

---

## 15. REPORTS & ANALYTICS

All report endpoints return JSON data by default. Append `?format=pdf` or `?format=excel` to export.

### Academic Reports

| Method | Endpoint | Access | Query Params | Description |
|--------|----------|--------|--------------|-------------|
| GET | `/api/v1/reports/student-profile/:enrollmentId` | Auth | — | Full student report |
| GET | `/api/v1/reports/class-list` | Auth | sectionId, academicYearId | Class roll book with photos |
| GET | `/api/v1/reports/attendance/monthly` | Auth | sectionId, month, year | Monthly attendance sheet |
| GET | `/api/v1/reports/attendance/defaulters` | super-admin, admin | programId, threshold | Defaulter list |
| GET | `/api/v1/reports/exam-result-sheet` | Auth | examEventId, sectionId | Result sheet |
| GET | `/api/v1/reports/topper-list` | Auth | examEventId, programId | Rank list |
| GET | `/api/v1/reports/pass-fail-analysis` | Auth | examEventId, sectionId | Pass/fail by subject |
| GET | `/api/v1/reports/subject-performance` | Auth | examEventId, courseId | Average marks per subject |
| GET | `/api/v1/reports/transcript/:enrollmentId` | Auth | — | Full cumulative transcript |

### Financial Reports

| Method | Endpoint | Access | Query Params | Description |
|--------|----------|--------|--------------|-------------|
| GET | `/api/v1/reports/fee/daily-collection` | super-admin, admin, accountant | date | Daily collection |
| GET | `/api/v1/reports/fee/monthly-income` | super-admin, admin, accountant | month, year | Monthly income |
| GET | `/api/v1/reports/fee/defaulters` | super-admin, admin, accountant | programId, aging | Defaulters with aging |
| GET | `/api/v1/reports/fee/by-payment-mode` | super-admin, admin, accountant | month, year | Cash/eSewa/Khalti breakdown |
| GET | `/api/v1/reports/scholarship` | super-admin, admin, accountant | academicYearId | Scholarship beneficiaries |
| GET | `/api/v1/reports/payroll/summary` | super-admin, admin, accountant | monthBS | Payroll summary |
| GET | `/api/v1/reports/expense` | super-admin, admin, accountant | startDate, endDate | Expense by category |

### Library Reports

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/reports/library/issue-register` | super-admin, librarian | Daily issue/return log |
| GET | `/api/v1/reports/library/overdue` | super-admin, librarian | Overdue books list |
| GET | `/api/v1/reports/library/fine-collection` | super-admin, librarian | Fine report |
| GET | `/api/v1/reports/library/catalog` | Auth | Full catalog report |
| GET | `/api/v1/reports/library/most-borrowed` | super-admin, librarian | Popularity ranking |

### Staff Reports

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/reports/staff/directory` | Auth | Staff directory |
| GET | `/api/v1/reports/staff/attendance` | super-admin, admin | Monthly staff attendance |
| GET | `/api/v1/reports/staff/leave-utilization` | super-admin, admin | Leave taken vs balance |
| GET | `/api/v1/reports/staff/teaching-load` | super-admin, admin | Hours per teacher |

### Analytics Dashboard

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/analytics/enrollment-trend` | super-admin, admin | Year-wise enrollment |
| GET | `/api/v1/analytics/fee-collection-trend` | super-admin, admin, accountant | Month-wise BS fee trend |
| GET | `/api/v1/analytics/attendance-heatmap` | super-admin, admin | Attendance heat map data |
| GET | `/api/v1/analytics/program-performance` | super-admin, admin | Program-wise avg GPA |
| GET | `/api/v1/analytics/dropout-rate` | super-admin, admin | Student dropout stats |
| GET | `/api/v1/analytics/gender-breakdown` | super-admin, admin | Gender-wise enrollment |
| GET | `/api/v1/analytics/district-map` | super-admin, admin | Student origin by district |
| GET | `/api/v1/analytics/dashboard-kpis` | Auth | Role-specific KPI cards |

```json
// GET /api/v1/analytics/dashboard-kpis (super-admin)
{
  "totalStudents": 1250,
  "activeStaff": 85,
  "todayAttendance": 94.2,
  "monthlyCollection": 4500000,
  "feeDefaulters": 42,
  "libraryIssuedToday": 18,
  "pendingLeaveApprovals": 5,
  "upcomingExams": 2
}
```

---

## 16. SETTINGS & CONFIGURATION

### Entities
```typescript
@Entity('system_settings')
export class SystemSettings {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ unique: true }) key: string;
  @Column({ type: 'jsonb' }) value: any;
  @Column({ nullable: true }) description: string;
  @UpdateDateColumn() updatedAt: Date;
}

@Entity('grading_scales')
export class GradingScale {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'enum', enum: ['TU-semester','TU-annual','NEB','KU','PU','CTEVT','custom'] }) system: string;
  @ManyToOne(() => Program, { nullable: true }) program: Program;
  @Column({ type: 'jsonb' }) scales: object[];  // [{min,max,grade,point}]
  @Column() passGrade: string;
  @Column() passPoint: number;
  @Column() passPercent: number;
  @UpdateDateColumn() updatedAt: Date;
}

@Entity('notification_templates')
export class NotificationTemplate {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ unique: true }) key: string;  // e.g. "fee_reminder_sms"
  @Column() subject: string;
  @Column({ type: 'text' }) bodyTemplate: string;  // supports {name}, {amount} etc.
  @Column({ type: 'enum', enum: ['sms','email','push'] }) channel: string;
  @Column({ default: true }) isActive: boolean;
}

@Entity('api_tokens')
export class ApiToken {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => User) createdBy: User;
  @Column() name: string;
  @Column() tokenHash: string;
  @Column({ type: 'jsonb', nullable: true }) allowedScopes: string[];
  @Column({ nullable: true }) expiresAt: Date;
  @Column({ default: true }) isActive: boolean;
  @CreateDateColumn() createdAt: Date;
}
```

### Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/settings/general` | Auth | Get general settings |
| PUT | `/api/v1/settings/general` | super-admin | Update general settings |
| GET | `/api/v1/settings/notifications` | super-admin, admin | Notification config |
| PUT | `/api/v1/settings/notifications` | super-admin | Update notification settings |
| GET | `/api/v1/settings/grading` | Auth | List grading scales |
| POST | `/api/v1/settings/grading` | super-admin, admin | Create grading scale |
| PUT | `/api/v1/settings/grading/:id` | super-admin, admin | Update grading scale |
| GET | `/api/v1/settings/fee` | Auth | Fee settings (fine rate, gateway config) |
| PUT | `/api/v1/settings/fee` | super-admin, admin | Update fee settings |
| GET | `/api/v1/notification-templates` | super-admin, admin | List SMS/email templates |
| PUT | `/api/v1/notification-templates/:id` | super-admin, admin | Update template |
| GET | `/api/v1/settings/security` | super-admin | Security settings |
| PUT | `/api/v1/settings/security` | super-admin | Update security settings |
| POST | `/api/v1/settings/backup` | super-admin | Trigger manual backup |
| GET | `/api/v1/settings/backup/history` | super-admin | Backup history |
| GET | `/api/v1/audit-logs` | super-admin | System audit log |
| GET | `/api/v1/api-tokens` | super-admin | List API tokens |
| POST | `/api/v1/api-tokens` | super-admin | Create API token |
| DELETE | `/api/v1/api-tokens/:id` | super-admin | Revoke token |

---

## 17. PARENT PORTAL (Role-Scoped Endpoints)

Parents access the same underlying API endpoints but receive **child-scoped** data. A parent can have multiple children; they select one child per session.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/parent/children` | List parent's children (enrollments) |
| GET | `/api/v1/parent/child/:enrollmentId/profile` | Child profile overview |
| GET | `/api/v1/parent/child/:enrollmentId/attendance` | Child monthly attendance + % |
| GET | `/api/v1/parent/child/:enrollmentId/results` | Child exam results |
| GET | `/api/v1/parent/child/:enrollmentId/assignments` | Child pending assignments |
| GET | `/api/v1/parent/child/:enrollmentId/fee-account` | Fee summary (due/paid) |
| POST | `/api/v1/parent/child/:enrollmentId/pay-fee` | Initiate online fee payment |
| GET | `/api/v1/parent/child/:enrollmentId/timetable` | Child's class timetable |
| GET | `/api/v1/parent/notices` | Notices targeted to parent role |
| POST | `/api/v1/parent/message/teacher` | Send message to class teacher |
| GET | `/api/v1/parent/events` | Upcoming college events |

---

## 18. STUDENT PORTAL (Role-Scoped Endpoints)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/student/profile` | Own profile + enrollment info |
| PUT | `/api/v1/student/profile` | Update contact details / password |
| GET | `/api/v1/student/timetable` | Own weekly timetable |
| GET | `/api/v1/student/attendance` | Own attendance (monthly calendar) |
| GET | `/api/v1/student/attendance/percentage` | Attendance % with threshold warning |
| POST | `/api/v1/student/leave` | Apply for student leave |
| GET | `/api/v1/student/results` | All semester/year results |
| GET | `/api/v1/student/results/:examEventId/marksheet` | Download marksheet PDF |
| GET | `/api/v1/student/exam-forms` | Exam form status per event |
| POST | `/api/v1/student/exam-forms/:examEventId/submit` | Fill exam form |
| GET | `/api/v1/student/exam-forms/:examEventId/admit-card` | Download admit card PDF |
| GET | `/api/v1/student/fee-account` | Fee summary (total, paid, due) |
| POST | `/api/v1/student/fee/pay-online` | Initiate eSewa/Khalti payment |
| GET | `/api/v1/student/library/issued` | Currently issued books |
| POST | `/api/v1/student/library/reserve/:bookId` | Reserve a book |
| GET | `/api/v1/student/assignments` | All assignments with status |
| POST | `/api/v1/student/assignments/:id/submit` | Submit assignment file |
| GET | `/api/v1/student/materials` | Course-wise study materials |
| GET | `/api/v1/student/notices` | Notices targeted to student |

---

## 19. GLOBAL PATTERNS & CONVENTIONS

### Standard Response Envelope
```json
// Success
{
  "success": true,
  "data": { ... },
  "message": "Operation successful",
  "meta": { "page": 1, "limit": 20, "total": 150, "totalPages": 8 }
}

// Error
{
  "success": false,
  "error": "VALIDATION_ERROR",
  "message": "phoneNumber must be a valid Nepali mobile number",
  "statusCode": 422
}
```

### Pagination (all list endpoints)
```
?page=1&limit=20&sortBy=createdAt&sortOrder=DESC
```

### Date Format
- All dates stored as `YYYY-MM-DD` (AD) in DB
- BS dates sent as strings e.g. `"2081-05-15"` and converted server-side
- Use `?calendar=BS` or `?calendar=AD` to control response format

### File Uploads
- `Content-Type: multipart/form-data`
- Max file size: 10MB
- Allowed types per field documented per endpoint
- Files stored in S3/MinIO, URLs returned in response

### Role Guards (Middleware)
```typescript
// Applied at route level
@Roles('super-admin', 'admin')
@UseGuards(JwtAuthGuard, RolesGuard)
```

### TypeORM DataSource Config
```typescript
// data-source.ts
export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
  synchronize: false,  // use migrations in production
  logging: process.env.NODE_ENV === 'development',
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});
```

### Environment Variables
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=cms_user
DB_PASS=strongpassword
DB_NAME=nepal_cms

JWT_SECRET=your_jwt_secret_64chars
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRES_IN=7d

ESEWA_MERCHANT_CODE=EPAYTEST
KHALTI_SECRET_KEY=test_secret_key
CONNECTIPS_MERCHANT_ID=mid

SPARROW_SMS_TOKEN=api_token
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=noreply@jcc.edu.np
SMTP_PASS=app_password

S3_BUCKET=nepal-cms-docs
S3_REGION=ap-south-1
S3_ACCESS_KEY=key
S3_SECRET_KEY=secret

REDIS_URL=redis://localhost:6379
```

---

## 20. NEXT.JS APP ROUTER STRUCTURE

```
src/
├── app/
│   ├── api/
│   │   └── v1/
│   │       ├── auth/
│   │       │   ├── login/route.ts
│   │       │   ├── logout/route.ts
│   │       │   ├── refresh/route.ts
│   │       │   └── me/route.ts
│   │       ├── users/
│   │       │   ├── route.ts            (GET list, POST create)
│   │       │   └── [id]/
│   │       │       ├── route.ts        (GET, PUT, DELETE)
│   │       │       └── toggle-status/route.ts
│   │       ├── students/
│   │       │   ├── route.ts
│   │       │   ├── [id]/route.ts
│   │       │   └── promote/route.ts
│   │       ├── applications/route.ts
│   │       ├── enrollments/route.ts
│   │       ├── sections/route.ts
│   │       ├── timetable/route.ts
│   │       ├── attendance/
│   │       │   ├── sessions/route.ts
│   │       │   └── defaulters/route.ts
│   │       ├── exam-events/route.ts
│   │       ├── marks/route.ts
│   │       ├── results/route.ts
│   │       ├── fee-structures/route.ts
│   │       ├── fee-transactions/route.ts
│   │       ├── payments/
│   │       │   ├── initiate/route.ts
│   │       │   ├── esewa/verify/route.ts
│   │       │   └── khalti/verify/route.ts
│   │       ├── books/route.ts
│   │       ├── book-issues/route.ts
│   │       ├── staff/route.ts
│   │       ├── payroll/route.ts
│   │       ├── notices/route.ts
│   │       ├── sms/send/route.ts
│   │       ├── assets/route.ts
│   │       ├── reports/
│   │       │   ├── attendance/monthly/route.ts
│   │       │   ├── fee/daily-collection/route.ts
│   │       │   └── ...
│   │       ├── analytics/
│   │       │   ├── dashboard-kpis/route.ts
│   │       │   └── enrollment-trend/route.ts
│   │       ├── settings/
│   │       │   ├── general/route.ts
│   │       │   ├── grading/route.ts
│   │       │   └── fee/route.ts
│   │       ├── parent/
│   │       │   ├── children/route.ts
│   │       │   └── child/[enrollmentId]/
│   │       │       ├── profile/route.ts
│   │       │       ├── attendance/route.ts
│   │       │       └── results/route.ts
│   │       └── student/
│   │           ├── profile/route.ts
│   │           ├── timetable/route.ts
│   │           ├── attendance/route.ts
│   │           └── results/route.ts
│   └── dashboard/
│       └── [role]/
│           ├── layout.tsx
│           ├── page.tsx
│           └── [module]/page.tsx
├── lib/
│   ├── db.ts              (TypeORM data source)
│   ├── auth.ts            (JWT helpers)
│   ├── middleware.ts       (role guard helpers)
│   └── pdf.ts             (Puppeteer PDF generation)
└── entities/
    ├── User.entity.ts
    ├── Enrollment.entity.ts
    ├── Course.entity.ts
    └── ...
```

---

*End of API Documentation — Nepal College Management System*  
*Parts 1–4 cover all modules excluding Hostel & Transport.*  
*Version: 1.0 | Stack: Next.js 15 · PostgreSQL · TypeORM · JWT*
