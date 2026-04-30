# ⚡ Quick Reference - Nepal CMS Authentication

## 🚀 Start Development

```bash
# Terminal 1: Backend
cd backend && npm run dev
# Runs on http://localhost:5000

# Terminal 2: Frontend  
cd frontend && npm run dev
# Runs on http://localhost:3000
```

## 🔑 Default Credentials

```
Username: admin
Password: admin123
```

## 📍 Key URLs

| Page | URL | Purpose |
|------|-----|---------|
| Login | `http://localhost:3000/login` | Authenticate user |
| Dashboard | `http://localhost:3000/dashboard` | Role selection |
| Users | `http://localhost:3000/dashboard/users` | Manage users |

## 🎯 Test Scenarios

### Test 1: Admin Creates Teacher ✅
1. Login as `admin/admin123`
2. Go to `/dashboard/users`
3. Click "Create User"
4. Select role: **Teacher**
5. Fill form and submit
6. **Result:** User created successfully

### Test 2: Admin Cannot Create Admin ❌
1. Login as `admin/admin123`
2. Go to `/dashboard/users`
3. Click "Create User"
4. **Result:** "Administrator" role NOT in dropdown
5. If manually sent: Backend returns 403 Forbidden

### Test 3: Super Admin Creates Admin ✅
1. Login as `super_admin/pass123` (if exists)
2. Go to `/dashboard/users`
3. Click "Create User"
4. Select role: **Administrator**
5. Fill form and submit
6. **Result:** Admin created successfully

## 🏗️ Architecture

```
Frontend (Next.js)
├── Context (AuthContext) → Manages auth state
├── API Client → Calls backend endpoints
├── Components → UI components
├── Pages → Login, Dashboard, Users
└── Utils → Authorization helpers

Backend (Express.js)
├── Routes → API endpoints
├── Controllers → Request handling
├── Services → Business logic with role checks
├── Middleware → Auth & authorization
└── Entities → Database models
```

## 🔓 Authentication Flow

```
1. User enters credentials (email/username/mobile + password)
2. Frontend sends to POST /auth/login
3. Backend validates and returns tokens
4. Frontend stores tokens in localStorage
5. Frontend stores user in React Context
6. User can now make authenticated requests
7. Tokens auto-refresh on expiration
8. Logout clears tokens and Context
```

## 📦 Key Files

### Backend
- `src/services/UserService.ts` - Role logic
- `src/controllers/UserController.ts` - API handlers
- `src/middlewares/authMiddleware.ts` - Token validation

### Frontend
- `src/lib/api.ts` - API client
- `src/context/AuthContext.tsx` - Auth state
- `src/app/login/page.tsx` - Login page
- `src/app/dashboard/users/page.tsx` - User management

## 🔒 Role Permissions

| Role | Can Create | Can Manage |
|------|-----------|-----------|
| Super Admin | Admin | Users |
| Admin | 8 roles* | Users |
| Others | Nothing | Nothing |

*Accountant, Librarian, Teacher, Class Teacher, Hostel Warden, Transport Manager, Student, Parent

## 🛠️ API Endpoints

### Auth
```
POST   /auth/login       - Login (returns tokens)
GET    /auth/me          - Get profile
POST   /auth/logout      - Logout
POST   /auth/refresh     - Refresh token
```

### Users  
```
GET    /users            - List users
POST   /users            - Create user ⭐
GET    /users/:id        - Get user
PUT    /users/:id        - Update user
DELETE /users/:id        - Deactivate user
```

## 💾 Token Management

```
localStorage
├── accessToken      (15 mins) - For API calls
└── refreshToken     (7 days)  - For getting new access token
```

## 🎨 UI Components Used

- Navbar (auth info & user link)
- Login Form (email/username/mobile + password)
- User Management (create/list/search)
- Loading spinners
- Error alerts
- Success messages

## 🧪 Testing Commands

### Test Login API
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### Test Create User
```bash
curl -X POST http://localhost:5000/api/v1/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"username":"test","email":"test@jcc.edu.np","password":"pass","role":"teacher"}'
```

### Test Get Users
```bash
curl -X GET http://localhost:5000/api/v1/users \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🚨 Common Issues

| Issue | Solution |
|-------|----------|
| "Cannot reach backend" | Check backend running on 5000 |
| "Invalid credentials" | Use admin/admin123 |
| Empty role dropdown | Check user's role is correct |
| Token expired | Wait 15 mins or refresh page |
| CORS error | Check backend CORS config |

## ✨ Features

✅ Real authentication (not mock)
✅ Role-based user creation
✅ Token auto-refresh
✅ Session persistence
✅ Search & filter users
✅ Error handling
✅ Loading states
✅ Responsive design
✅ TypeScript support
✅ Professional UI

## 📞 Documentation Files

- **INTEGRATION_GUIDE.md** - Complete setup guide
- **AUTHENTICATION_SUMMARY.md** - Feature overview
- **This file** - Quick reference

## 🎓 Learning Path

1. Understand auth flow (see above)
2. Test login with admin/admin123
3. Test creating users
4. Test role restrictions
5. Review code in mentioned files
6. Customize roles/permissions as needed

## 🔥 Production Checklist

- [ ] Change default admin password
- [ ] Set JWT_SECRET to strong value
- [ ] Configure CORS properly
- [ ] Use HTTPS in production
- [ ] Set NODE_ENV=production
- [ ] Configure database backups
- [ ] Add audit logging
- [ ] Test all scenarios
- [ ] Set up monitoring
- [ ] Create admin/super_admin accounts

---

**Everything is working! Go test it now!** 🚀
