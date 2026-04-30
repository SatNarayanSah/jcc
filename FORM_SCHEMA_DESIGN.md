# College Management System Form Schema Design

This document outlines the required fields and data structures for various account creation forms in the system, aligned with the updated database schema.

---

## 1. Student Admission / Account Creation Form

Used for both initial application and when an admin creates a student account.

### Personal Information
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `fullNameEn` | String | Yes | Full name in English |
| `fullNameNp` | String | No | Full name in Nepali |
| `email` | String | Yes | Unique email address |
| `phone` | String | Yes | Mobile number |
| `dobAD` | Date | Yes | Date of Birth (A.D.) |
| `dobBS` | String | No | Date of Birth (B.S.) |
| `gender` | Enum | Yes | `male`, `female`, `other` |
| `bloodGroup` | String | No | e.g., `A+`, `O-` |
| `photo` | File/Path| No | Profile photo |

### Address Details
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `province` | String | No | Permanent province |
| `district` | String | No | Permanent district |
| `municipality`| String | No | Permanent municipality |
| `ward` | String | No | Permanent ward |
| `permanentAddress` | String | No | Full permanent address |
| `temporaryAddress` | String | No | Full temporary address |

### Academic & Admission Info
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `programId` | UUID | Yes | Target Academic Program |
| `admissionDate`| String | No | Date of Admission (B.S.) |
| `batch` | String | No | e.g., `2081` |
| `admissionFormData`| JSON | No | Raw data from initial application form |

### Guardian Info
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `fatherName` | String | No | Father's full name |
| `motherName` | String | No | Mother's full name |
| `guardianName`| String | No | Primary guardian's name |
| `guardianPhone`| String | No | Guardian's phone number |

---

## 2. Staff / Faculty Creation Form

Used by Admin to create accounts for Teachers, Accountants, etc.

### User Account
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `username` | String | Yes | Unique login username |
| `email` | String | Yes | Unique email address |
| `password` | String | Yes | Initial password |
| `role` | Enum | Yes | `faculty`, `staff`, `teacher`, `librarian`, etc. |

### Professional Details
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `staffId` | String | Yes | Unique Staff ID |
| `departmentId`| UUID | Yes | Assigned Department |
| `designation` | Enum | Yes | `lecturer`, `hod`, `accountant`, etc. |
| `employmentType`| Enum | Yes | `permanent`, `contract`, `part_time` |
| `basicSalary` | Decimal| No | Base monthly salary |

---

## 3. Department Creation Form

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | String | Yes | Department name |
| `code` | String | Yes | Unique short code |
| `hodId` | UUID | No | User ID of the Head of Department |

---

## 4. Course Registration Form

Used to register a student for specific courses in a semester.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `studentId` | UUID | Yes | Student User ID |
| `courseId` | UUID | Yes | Course ID |
| `semesterId` | UUID | Yes | Semester ID |
| `status` | Enum | Yes | `registered`, `dropped`, `completed` |

---

## Implementation Notes

- **Validation**: All backend endpoints should validate these fields using the corresponding entities or a validation library (e.g., Joi, Zod).
- **User Creation**: Creating a Student or Staff record MUST also create a corresponding entry in the `Users` table for authentication.
- **Roles**: Use the `UserRole` enum to enforce granular permissions across the system.
