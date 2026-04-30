# Nepal CMS - Backend & Frontend Authentication Integration Guide

## ✅ What's Been Implemented

### Backend (Express.js + TypeScript)
1. **Role-Based User Creation**
   - Super Admin → Can create Admin accounts only
   - Admin → Can create Accountant, Librarian, Teacher, Class Teacher, Hostel Warden, Transport Manager, Student, Parent
   - Other roles → Cannot create users

2. **Enhanced UserService** (`src/services/UserService.ts`)
   - Role hierarchy validation during user creation
   - `createUserAsAdmin()` method with authorization checks
   - Descriptive error messages for unauthorized attempts

3. **Updated UserController** (`src/controllers/UserController.ts`)
   - Extracts creator role from JWT token
   - Validates role permissions before creating user
   - Returns 403 Forbidden for unauthorized attempts

### Frontend (Next.js + React)
1. **API Client** (`src/lib/api.ts`)
   - Handles all backend communication
   - Automatic JWT token management
   - Token refresh on expiration
   - TypeScript interfaces for all API responses

2. **AuthContext** (`src/context/AuthContext.tsx`)
   - Real backend authentication
   - Persists tokens in localStorage
   - Auto-refresh on app load
   - User profile management

3. **Login Page** (`src/app/login/page.tsx`)
   - Supports email, username, or mobile login
   - Real credentials (not mock)
   - Error handling & loading states
   - Demo credentials hint

4. **User Management Dashboard** (`src/app/dashboard/users/page.tsx`)
   - Create users with role restrictions
   - Search/filter users
   - List all users in table format
   - Deactivate users
   - Role-aware form (only shows allowed roles)

5. **Updated Navbar**
   - Shows authenticated user info
   - User management link for Admin/Super Admin
   - Logout functionality

## 🚀 Quick Start

### 1. Setup Backend

```bash
cd backend

# Install dependencies (if not done)
npm install

# Create database (if using PostgreSQL)
# Make sure your DB is running and configured in .env

# Set environment variables
# Create .env file with:
# DATABASE_URL=your_connection_string
# JWT_SECRET=your_secret_key
# NODE_ENV=development

# Start backend server
npm run dev
```

Backend will run on `http://localhost:5000`

### 2. Setup Frontend

```bash
cd frontend

# Install dependencies (if not done)
npm install

# Backend API URL is already configured in .env.local
# NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1

# Start frontend dev server
npm run dev
```

Frontend will run on `http://localhost:3000`

### 3. Test Authentication

#### Login as Admin
1. Go to `http://localhost:3000/login`
2. Enter credentials:
   - Username/Email/Mobile: `admin`
   - Password: `admin123`
3. Click "Sign In"
4. Should redirect to dashboard

#### Create a New User (Admin)
1. After login, look for **Users** icon in navbar (top right)
2. Click it or navigate to `http://localhost:3000/dashboard/users`
3. Click "Create User" button
4. Fill in the form:
   - Username: `teacher1`
   - Email: `teacher1@jcc.edu.np`
   - Password: `pass123`
   - Mobile: `9841234567`
   - Role: Select from allowed roles (Admin can select: Accountant, Librarian, Teacher, etc.)
5. Click "Create User"
6. User will appear in the users list

### 4. Test Role Restrictions

#### As Super Admin
- Can only create **Admin** accounts
- Try creating a Teacher as Super Admin → Should get error
- Error message: "super_admin can only create users with roles: admin"

#### As Admin
- Can create multiple roles (not Admin)
- Try creating another Admin → Should get error
- Error message: "admin can only create users with roles: accountant, librarian, teacher, ..."

## 📋 API Endpoints

### Authentication
```
POST /api/v1/auth/login
Body: { username: string, password: string }
Returns: { user, accessToken, refreshToken, expiresIn }

POST /api/v1/auth/logout
Returns: { message }

POST /api/v1/auth/refresh
Body: { refreshToken: string }
Returns: { accessToken, expiresIn }

GET /api/v1/auth/me
Headers: { Authorization: Bearer TOKEN }
Returns: { user }
```

### Users Management
```
GET /api/v1/users?page=1&limit=20&role=teacher&search=john
Headers: { Authorization: Bearer TOKEN }
Returns: { users, page, limit, total, totalPages }

POST /api/v1/users
Headers: { Authorization: Bearer TOKEN }
Body: { username, password, email, mobile, role }
Returns: { user }

GET /api/v1/users/:id
Headers: { Authorization: Bearer TOKEN }
Returns: { user }

PUT /api/v1/users/:id
Headers: { Authorization: Bearer TOKEN }
Body: { ...updateData }
Returns: { user }

DELETE /api/v1/users/:id
Headers: { Authorization: Bearer TOKEN }
Returns: { message }
```

## 🔒 Security Features

✅ JWT-based authentication
✅ Automatic token refresh
✅ Role-based access control (RBAC)
✅ Backend validation of user creation permissions
✅ Secure password hashing (bcrypt)
✅ HTTP-only cookie support
✅ Bearer token authentication

## 📁 File Structure

```
Backend:
- src/services/UserService.ts       (Role-based logic)
- src/controllers/UserController.ts (Authorization checks)
- src/middlewares/authMiddleware.ts (Token validation)
- src/entities/User.ts              (Role enum)

Frontend:
- src/lib/api.ts                    (API client)
- src/context/AuthContext.tsx       (Auth state)
- src/app/login/page.tsx           (Login form)
- src/app/dashboard/users/page.tsx (User management)
- src/components/Navbar.tsx         (Updated nav)
- .env.local                        (API config)
```

## 🧪 Test Scenarios

### Scenario 1: Admin Creates Teacher
1. Login as admin/admin123
2. Go to users page
3. Create user with role "Teacher"
4. ✅ Should succeed

### Scenario 2: Admin Tries to Create Admin
1. Login as admin/admin123
2. Go to users page
3. Try to select "Administrator" role
4. ❌ Role not in dropdown (prevented on frontend)
5. If manually submitted: Backend returns 403

### Scenario 3: Super Admin Creates Admin
1. Ensure super_admin account exists
2. Login as super_admin
3. Go to users page
4. Only "Administrator" role available
5. Create admin user
6. ✅ Should succeed

### Scenario 4: Student Cannot Create Users
1. Login as student
2. Try accessing `/dashboard/users`
3. ❌ Redirected to dashboard (no permission)

## 🐛 Troubleshooting

### "Cannot reach backend" Error
- Check backend is running on port 5000
- Verify `.env.local` has correct `NEXT_PUBLIC_API_URL`
- Check CORS is enabled in backend

### "Invalid credentials" Error
- Ensure database has users table
- Default admin user might not exist
- Check `.env` variables are set

### Token Expires Immediately
- Check JWT_SECRET in backend .env
- Verify system time is correct
- Check token expiry times

### Role selection dropdown empty
- Ensure logged-in user's role is recognized
- Check role values match exactly (case-sensitive)
- Admin user's role should be "admin" (lowercase)

## 📞 Next Steps

1. **Test all scenarios** above
2. **Create more test users** with different roles
3. **Verify frontend redirects** work properly
4. **Test token refresh** by waiting ~15 min for token expiry
5. **Add more features** like:
   - User profile editing
   - Password change
   - Role management UI
   - Audit logging

## 🎯 Features Ready to Use

✅ Full authentication system
✅ Role-based user creation
✅ User management dashboard
✅ Search/filter users
✅ User listing
✅ Login/Logout
✅ Token persistence
✅ Error handling
✅ Loading states
✅ Responsive UI

---

**Made with ❤️ for Nepal Community College CMS**
