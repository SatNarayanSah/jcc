"use client";

import React, { useState } from "react";
import { useParams, useRouter, usePathname } from "next/navigation";
import { 
  Users, UserCheck, CalendarCheck, Wallet, Activity, Banknote, Clock, 
  Coins, AlertCircle, TrendingUp, FileText, Book, BookOpen, DollarSign, 
  Video, UserX, FileEdit, Calendar, CheckCircle, TrendingDown, 
  MessageSquare, GraduationCap, CreditCard, Star, Bell, Home, Wrench, 
  Coffee, Truck, AlertTriangle, Droplets, Menu, X, LogOut, ChevronRight,
  Search, Settings, LayoutDashboard, UserPlus, ClipboardList, PenTool
} from "lucide-react";
import dashboardsData from "@/data/dashboards.json";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();
  
  // Try to determine role from path or default to admin for preview
  const roleMatch = pathname.match(/\/dashboard\/([^/]+)/);
  const role = roleMatch ? roleMatch[1] : "super-admin";
  const dashboard = (dashboardsData.roles as any)[role] || dashboardsData.roles["super-admin"];

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? "w-64" : "w-20"
        } bg-[var(--primary)] text-white transition-all duration-300 ease-in-out flex flex-col z-50 shadow-xl`}
      >
        <div className="p-4 flex items-center justify-between border-b border-white/10 h-16">
          {isSidebarOpen && <span className="text-xl font-bold tracking-tight italic">NepalCMS</span>}
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="p-1 hover:bg-white/10 rounded transition ml-auto"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 mt-6 overflow-y-auto overflow-x-hidden hide-scrollbar px-3 space-y-1">
          {dashboard.sidebar.map((item: string, idx: number) => {
            const isActive = pathname.includes(item.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-"));
            return (
              <div 
                key={idx}
                className={`flex items-center p-3 cursor-pointer rounded-lg hover:bg-white/10 transition ${
                  idx === 0 && pathname.endsWith(role) ? "bg-[var(--secondary)] text-white shadow-lg" : "text-gray-300 hover:text-white"
                }`}
              >
                <div className="min-w-[24px] flex justify-center">
                   <LayoutDashboard size={18} className="opacity-70" />
                </div>
                {isSidebarOpen && <span className="ml-4 whitespace-nowrap font-medium">{item}</span>}
              </div>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center p-2 cursor-pointer hover:bg-white/10 rounded-lg transition text-gray-300 hover:text-white">
            <LogOut size={20} />
            {isSidebarOpen && <span className="ml-4">Logout</span>}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[var(--background)]">
        {/* Navbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm shrink-0">
          <div className="flex items-center flex-1">
             <div className="relative w-64 hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Search students, records..." 
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
                />
             </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="relative">
               <Bell size={20} className="text-gray-500 cursor-pointer" />
               <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--secondary)] text-white text-[10px] flex items-center justify-center rounded-full font-bold">3</span>
            </div>
            
            <div className="flex items-center space-x-3 border-l pl-6">
              <div className="flex flex-col items-end">
                <span className="text-sm font-semibold text-gray-700">John Doe</span>
                <span className="text-xs text-[var(--muted)] font-medium capitalize">{role.replace("-", " ")}</span>
              </div>
              <div className="w-10 h-10 bg-[var(--primary)] text-white rounded-full flex items-center justify-center font-bold shadow-md">
                JD
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto hide-scrollbar">
          {children}
        </div>
      </main>
    </div>
  );
}
