"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { 
  Shield, User, Landmark, Book, GraduationCap, Users, 
  Home, Truck, HardHat, School, Loader
} from "lucide-react";
import dashboardsData from "@/data/dashboards.json";

const roleIcons: Record<string, any> = {
  "super-admin": Shield,
  "admin": School,
  "accountant": Landmark,
  "librarian": Book,
  "teacher": User,
  "class-teacher": Users,
  "student": GraduationCap,
  "parent": Users,
  "hostel-warden": Home,
  "transport-manager": Truck
};

export default function DashboardSelection() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
    if (!isLoading && isAuthenticated && user?.mustChangePassword) {
      router.push("/change-password");
    }

    // Only super_admin can access the dashboard role-selection page.
    if (!isLoading && isAuthenticated && user && user.role !== "super_admin") {
      const roleSlug = user.role.replace("_", "-");
      router.push(`/dashboard/${roleSlug}`);
    }
  }, [isLoading, isAuthenticated, user, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect via useEffect
  }

  // Non-super_admin users are redirected to their own dashboard.
  if (user?.role !== "super_admin") {
    return null;
  }

  // If user is not super_admin or admin, maybe they should only see their own dashboard
  const userRole = user?.role.replace("_", "-");
  
  const roles = Object.keys(dashboardsData.roles);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-indigo-900 mb-4">
            Welcome, {user?.username}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Access your dedicated dashboard or manage system components.
          </p>
          <div className="mt-4 inline-flex items-center px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-bold uppercase tracking-wider">
            Logged in as: {user?.role.replace("_", " ")}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {roles.map((roleKey) => {
            const role = (dashboardsData.roles as any)[roleKey];
            const Icon = roleIcons[roleKey] || User;
            
            // Only allow access to their own dashboard or all if they are admin/super_admin
            const isAllowed = user?.role === "super_admin" || user?.role === "admin" || userRole === roleKey;

            if (!isAllowed) return null;

            return (
              <Link 
                key={roleKey} 
                href={`/dashboard/${roleKey}`}
                className="group bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-indigo-200 transition-all duration-300 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <Icon size={32} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{role.title.replace("Dashboard", "").replace("Portal", "")}</h3>
                <p className="text-sm text-gray-500 mb-4">View metrics and management tools for {roleKey.replace("-", " ")}s.</p>
                <span className="text-indigo-600 font-semibold text-sm group-hover:translate-x-1 transition-transform inline-flex items-center">
                  Access Dashboard <span className="ml-1">→</span>
                </span>
              </Link>
            );
          })}
        </div>

        {(user?.role === "super_admin" || user?.role === "admin") && (
          <div className="mt-12 flex justify-center">
            <Link 
              href="/dashboard/users"
              className="px-8 py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-3"
            >
              <Users size={24} />
              Manage System Users
            </Link>
          </div>
        )}

        <div className="mt-16 bg-indigo-900 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0 md:mr-8 text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2"> Dashboard</h2>
            <p className="text-indigo-200">Fully integrated with backend authentication and role-based access control.</p>
          </div>
          <div className="flex space-x-4">
             <div className="px-6 py-3 bg-white text-indigo-900 rounded-xl font-bold">{user?.role.toUpperCase()}</div>
             <div className="px-6 py-3 bg-indigo-800 text-white border border-indigo-700 rounded-xl font-bold">ACTIVE</div>
          </div>
        </div>
      </div>
    </div>
  );
}
