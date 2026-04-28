"use client";

import React from "react";
import Link from "next/link";
import { 
  Shield, User, Landmark, Book, GraduationCap, Users, 
  Home, Truck, HardHat, School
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
  const roles = Object.keys(dashboardsData.roles);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-indigo-900 mb-4">
            Nepal College Management System
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select a role to view its dedicated, responsive dashboard driven by JSON data.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {roles.map((roleKey) => {
            const role = (dashboardsData.roles as any)[roleKey];
            const Icon = roleIcons[roleKey] || User;
            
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

        <div className="mt-16 bg-indigo-900 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0 md:mr-8 text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">Ready to implement?</h2>
            <p className="text-indigo-200">This frontend is fully responsive and consistent across all roles.</p>
          </div>
          <div className="flex space-x-4">
             <div className="px-6 py-3 bg-white text-indigo-900 rounded-xl font-bold">JSON Powered</div>
             <div className="px-6 py-3 bg-indigo-800 text-white border border-indigo-700 rounded-xl font-bold">Next.js 15+</div>
          </div>
        </div>
      </div>
    </div>
  );
}
