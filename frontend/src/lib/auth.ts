/**
 * Authorization utilities for role-based access control
 * Helps determine what actions a user can perform
 */

export type UserRole = 
  | 'super_admin' 
  | 'admin' 
  | 'accountant' 
  | 'librarian' 
  | 'teacher' 
  | 'class_teacher' 
  | 'hostel_warden' 
  | 'transport_manager' 
  | 'student' 
  | 'parent';

// Define what roles can be created by each role
export const ROLE_CREATION_PERMISSIONS: Record<UserRole, UserRole[]> = {
  super_admin: ['admin'],
  admin: ['accountant', 'librarian', 'teacher', 'class_teacher', 'hostel_warden', 'transport_manager', 'student', 'parent'],
  accountant: [],
  librarian: [],
  teacher: [],
  class_teacher: [],
  hostel_warden: [],
  transport_manager: [],
  student: [],
  parent: [],
};

// Human-readable role labels
export const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: 'Super Administrator',
  admin: 'Administrator',
  accountant: 'Accountant',
  librarian: 'Librarian',
  teacher: 'Teacher',
  class_teacher: 'Class Teacher',
  hostel_warden: 'Hostel Warden',
  transport_manager: 'Transport Manager',
  student: 'Student',
  parent: 'Parent',
};

// Role colors for UI
export const ROLE_COLORS: Record<UserRole, string> = {
  super_admin: 'bg-red-100 text-red-800',
  admin: 'bg-orange-100 text-orange-800',
  accountant: 'bg-green-100 text-green-800',
  librarian: 'bg-blue-100 text-blue-800',
  teacher: 'bg-purple-100 text-purple-800',
  class_teacher: 'bg-indigo-100 text-indigo-800',
  hostel_warden: 'bg-pink-100 text-pink-800',
  transport_manager: 'bg-cyan-100 text-cyan-800',
  student: 'bg-gray-100 text-gray-800',
  parent: 'bg-yellow-100 text-yellow-800',
};

/**
 * Check if a user role can create users
 */
export function canCreateUsers(role: UserRole): boolean {
  return ROLE_CREATION_PERMISSIONS[role].length > 0;
}

/**
 * Get roles that a user can create
 */
export function getCreatableRoles(role: UserRole): UserRole[] {
  return ROLE_CREATION_PERMISSIONS[role];
}

/**
 * Check if a user can create a specific role
 */
export function canCreateRole(userRole: UserRole, targetRole: UserRole): boolean {
  return ROLE_CREATION_PERMISSIONS[userRole].includes(targetRole);
}

/**
 * Get human-readable label for a role
 */
export function getRoleLabel(role: string | UserRole): string {
  return ROLE_LABELS[role as UserRole] || role;
}

/**
 * Get color classes for a role badge
 */
export function getRoleColor(role: string | UserRole): string {
  return ROLE_COLORS[role as UserRole] || 'bg-gray-100 text-gray-800';
}

/**
 * Check if user has admin-like permissions
 */
export function isAdministrator(role: UserRole): boolean {
  return role === 'super_admin' || role === 'admin';
}

/**
 * Check if user is super admin
 */
export function isSuperAdmin(role: UserRole): boolean {
  return role === 'super_admin';
}

/**
 * Get list of all available roles
 */
export function getAllRoles(): UserRole[] {
  return Object.keys(ROLE_LABELS) as UserRole[];
}

/**
 * Get list of staff roles (non-student/parent)
 */
export function getStaffRoles(): UserRole[] {
  return [
    'super_admin',
    'admin',
    'accountant',
    'librarian',
    'teacher',
    'class_teacher',
    'hostel_warden',
    'transport_manager',
  ];
}

/**
 * Get list of student roles
 */
export function getStudentRoles(): UserRole[] {
  return ['student', 'parent'];
}
