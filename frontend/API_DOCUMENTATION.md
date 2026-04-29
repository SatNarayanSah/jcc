# 📖 Janakpur Community College - Full API Documentation

This document provides technical details for every API endpoint in the JCC Backend.



## 🔐 Authentication & Authorization

### 1. Login
- **Endpoint:** `POST /auth/login`
- **Body:**
  ```json
  {
    "username": "john_doe",
    "password": "securePassword123"
  }
  ```
- **Response (200 OK):**
  ```json
  {
    "access_token": "eyJhbGci...",
    "user": {
      "id": "uuid",
      "username": "john_doe",
      "role": "ADMIN"
    }
  }
  ```

---

## 👥 User & Role Management (RBAC)

### 2. Create Admin Account
- **Endpoint:** `POST /users/admin`
- **Auth:** `SUPER_ADMIN` Only
- **Body:**
  ```json
  {
    "username": "admin_janakpur",
    "email": "admin@jcc.edu.np",
    "password": "initialPassword",
    "role": "ADMIN"
  }
  ```

### 3. Create Staff Account
- **Endpoint:** `POST /users/staff`
- **Auth:** `ADMIN` Only
- **Body:**
  ```json
  {
    "username": "teacher_01",
    "role": "TEACHER",
    "department": "BIT",
    "salary": 45000
  }
  ```

### 4. Register Student & Parent
- **Endpoint:** `POST /users/student-parent`
- **Auth:** `ADMIN` Only
- **Description:** Creates both Student and Parent users and links them.
- **Body:**
  ```json
  {
    "student": {
      "name": "Arun Kumar",
      "program": "BIT",
      "semester": 1
    },
    "parent": {
      "name": "Sita Ram",
      "mobile": "9800000000"
    }
  }
  ```

---

## 🎓 Academic Modules

### 5. Mark Attendance
- **Endpoint:** `POST /academics/attendance`
- **Auth:** `TEACHER`, `ADMIN`
- **Body:**
  ```json
  {
    "subjectId": "uuid",
    "date": "2081-01-15",
    "records": [
      { "studentId": "uuid-1", "status": "PRESENT" },
      { "studentId": "uuid-2", "status": "ABSENT" }
    ]
  }
  ```

### 6. Upload Exam Marks
- **Endpoint:** `POST /exams/marks`
- **Auth:** `TEACHER`, `ADMIN`
- **Body:**
  ```json
  {
    "examId": "uuid",
    "subjectId": "uuid",
    "marks": [
      { "studentId": "uuid-1", "score": 85 },
      { "studentId": "uuid-2", "score": 42 }
    ]
  }
  ```

---

## 💰 Finance & Fee Management

### 7. Initiate Online Payment
- **Endpoint:** `POST /payments/initiate`
- **Auth:** `STUDENT`, `PARENT`
- **Body:**
  ```json
  {
    "amount": 15000,
    "feeType": "TUITION_FEES",
    "gateway": "ESEWA"
  }
  ```
- **Response:** Returns redirect URL or signed parameters for the gateway.

### 8. Collect Cash Payment
- **Endpoint:** `POST /payments/collect-cash`
- **Auth:** `ACCOUNTANT`, `ADMIN`
- **Body:**
  ```json
  {
    "studentId": "uuid",
    "amount": 5000,
    "receivedBy": "staff-uuid"
  }
  ```

---

## 📚 Library Module

### 9. Issue Book
- **Endpoint:** `POST /library/issue`
- **Auth:** `LIBRARIAN`, `ADMIN`
- **Body:**
  ```json
  {
    "bookId": "uuid",
    "studentId": "uuid",
    "dueDate": "2081-02-01"
  }
  ```

### 10. Return Book
- **Endpoint:** `POST /library/return/:issueId`
- **Auth:** `LIBRARIAN`
- **Response:**
  ```json
  {
    "status": "RETURNED",
    "fineAmount": 50,
    "daysOverdue": 2
  }
  ```

---

## 📢 Communication

### 11. Post Notice
- **Endpoint:** `POST /notices`
- **Auth:** `ADMIN`
- **Body:**
  ```json
  {
    "title": "Public Holiday - Holi",
    "content": "College will remain closed on 10th Chaitra.",
    "targetRoles": ["STUDENT", "TEACHER"],
    "isUrgent": true
  }
  ```

---

## 🚦 Status Codes
- `200 OK`: Request successful.
- `201 Created`: Resource created successfully.
- `401 Unauthorized`: Authentication failed.
- `403 Forbidden`: Role not authorized for this action.
- `404 Not Found`: Resource does not exist.
- `500 Internal Server Error`: Server-side error.
