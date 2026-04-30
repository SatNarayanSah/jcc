/**
 * Global Types for Nepal CMS
 * Used throughout frontend and frontend API integration
 */

// ============================================================================
// AUTH TYPES
// ============================================================================

export type UserRole = 
  | 'super_admin' 
  | 'admin' 
  | 'faculty'
  | 'staff'
  | 'accountant' 
  | 'librarian' 
  | 'teacher' 
  | 'class_teacher' 
  | 'hostel_warden' 
  | 'transport_manager' 
  | 'student' 
  | 'parent';

export interface User {
  id: string;
  username: string;
  email: string;
  mobile?: string;
  role: UserRole;
  isActive: boolean;
  profilePhoto?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginRequest {
  username: string; // Can be email, username, or mobile
  password: string;
}

export interface LoginResponse {
  user: {
    id: string;
    username: string;
    role: UserRole;
    email: string;
    mobile: string;
    profilePhoto?: string;
  };
  accessToken: string;
  refreshToken: string;
  expiresIn: number; // In seconds
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

// ============================================================================
// USER MANAGEMENT TYPES
// ============================================================================

export interface CreateUserRequest {
  username: string;
  password: string;
  email: string;
  mobile?: string;
  role: UserRole;
}

export interface UpdateUserRequest {
  username?: string;
  email?: string;
  mobile?: string;
  role?: UserRole;
  isActive?: boolean;
  profilePhoto?: string;
}

export interface GetUsersResponse {
  users: User[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface GetUsersFilters {
  page?: number;
  limit?: number;
  role?: UserRole;
  isActive?: boolean;
  search?: string;
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  meta?: Record<string, any>;
}

export interface ApiError {
  status: number;
  code: string;
  message: string;
  timestamp?: string;
}

// ============================================================================
// PERMISSION TYPES
// ============================================================================

export interface RolePermissions {
  canCreateUsers: boolean;
  creatableRoles: UserRole[];
  canManageUsers: boolean;
  canDeleteUsers: boolean;
  canEditUsers: boolean;
}

// ============================================================================
// FORM TYPES
// ============================================================================

export interface LoginFormData {
  username: string;
  password: string;
  rememberMe?: boolean;
}

export interface CreateUserFormData {
  username: string;
  email: string;
  password: string;
  mobile: string;
  role: UserRole;
}

// ============================================================================
// NOTIFICATION TYPES
// ============================================================================

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  duration?: number; // In milliseconds
}

// ============================================================================
// PAGINATION TYPES
// ============================================================================

export interface PaginationParams {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// ============================================================================
// TABLE TYPES
// ============================================================================

export interface TableColumn<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  width?: string;
  render?: (value: any, row: T) => React.ReactNode;
}

export interface TableState {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  searchQuery?: string;
}

// ============================================================================
// HOOK RETURN TYPES
// ============================================================================

export interface UseAsyncResult<T> {
  data: T | null;
  error: Error | null;
  isLoading: boolean;
  retry: () => Promise<void>;
}

export interface UseFormResult<T> {
  values: T;
  errors: Record<string, string>;
  isSubmitting: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  setValues: (values: T) => void;
  setErrors: (errors: Record<string, string>) => void;
}

// ============================================================================
// ROUTE TYPES
// ============================================================================

export interface RouteConfig {
  path: string;
  label: string;
  requiresAuth: boolean;
  allowedRoles?: UserRole[];
  icon?: React.ComponentType<any>;
}

// ============================================================================
// DASHBOARD TYPES
// ============================================================================

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalStudents: number;
  totalTeachers: number;
  totalAdmins: number;
}

export interface DashboardCard {
  title: string;
  value: string | number;
  icon: React.ComponentType<any>;
  color: string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
}

// ============================================================================
// EXPORT ALL TYPES AS NAMESPACE
// ============================================================================

export namespace CMS {
  export type Role = UserRole;
  export type AuthContext = AuthContextType;
  export type ApiResp<T = any> = ApiResponse<T>;
  export type Response<T = any> = ApiResponse<T>;
  export type Login = LoginRequest;
  export type CreateUser = CreateUserRequest;
  export type UpdateUser = UpdateUserRequest;
  export type UserRecord = User;
}

// ============================================================================
// TYPE GUARDS
// ============================================================================

export function isUser(obj: any): obj is User {
  return (
    obj &&
    typeof obj.id === 'string' &&
    typeof obj.username === 'string' &&
    typeof obj.email === 'string' &&
    typeof obj.role === 'string'
  );
}

export function isLoginResponse(obj: any): obj is LoginResponse {
  return (
    obj &&
    obj.user &&
    typeof obj.accessToken === 'string' &&
    typeof obj.refreshToken === 'string'
  );
}

export function isApiResponse<T = any>(obj: any): obj is ApiResponse<T> {
  return (
    obj &&
    typeof obj.success === 'boolean' &&
    typeof obj.message === 'string'
  );
}

export function isUserRole(value: any): value is UserRole {
  const validRoles: UserRole[] = [
    'super_admin',
    'admin',
    'faculty',
    'staff',
    'accountant',
    'librarian',
    'teacher',
    'class_teacher',
    'hostel_warden',
    'transport_manager',
    'student',
    'parent',
  ];
  return validRoles.includes(value);
}
