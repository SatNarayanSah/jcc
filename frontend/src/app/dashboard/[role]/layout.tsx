"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter, usePathname } from "next/navigation";
import { 
  Users, UserCheck, CalendarCheck, Wallet, Activity, Banknote, Clock, 
  Coins, AlertCircle, TrendingUp, FileText, Book, BookOpen, DollarSign, 
  Video, UserX, FileEdit, Calendar, CheckCircle, TrendingDown, 
  MessageSquare, GraduationCap, CreditCard, Star, Bell, Home,  
  Coffee, Truck, AlertTriangle, Droplets, Menu, X, LogOut, ChevronRight,
  Search, Settings, LayoutDashboard, Database, Shield, BookMarked,
  UserPlus, FileCheck, Landmark, ClipboardList, Briefcase, MapPin, 
  Package, PieChart, Sliders, Loader
} from "lucide-react";
import dashboardsData from "@/data/dashboards.json";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const iconMap: Record<string, any> = {
  "Dashboard": LayoutDashboard,
  "Admission": UserPlus,
  "Students": Users,
  "Academics": BookMarked,
  "Fee & Accounts": Wallet,
  "Fee Collection": Coins,
  "Library": Book,
  "Staff / HR": Briefcase,
  "Hostel": Home,
  "Transport": Truck,
  "Notice & Communication": Bell,
  "Inventory": Package,
  "Reports": PieChart,
  "Settings": Settings,
  "My Classes": Video,
  "Attendance": CalendarCheck,
  "Marks Entry": FileEdit,
  "Leave": Calendar,
  "My Class Records": Database,
  "Student Progress": Activity,
  "Remarks": MessageSquare,
  "Notices": Bell,
  "My Schedule": Clock,
  "Results": GraduationCap,
  "Fees": CreditCard,
  "Child Progress": TrendingUp,
  "Contact Teacher": MessageSquare,
  "Rooms": Home,
  "Complaints": AlertCircle,
  "Mess": Coffee,
  "Routes": MapPin,
  "Vehicles": Truck,
  "Drivers": Users,
  "Student List": Users,
  "Maintenance": Sliders,
  "Catalog": BookOpen,
  "Issue/Return": FileCheck,
  "Members": Users,
  "Fines": DollarSign,
  "Ledger": Landmark,
  "Payroll": Wallet,
  "Invoices": FileText
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const role = params.role as string;
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const dashboard = (dashboardsData.roles as any)[role];

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
      return;
    }

    if (!isLoading && user) {
      if (user.mustChangePassword) {
        router.push("/change-password");
        return;
      }
      const userRoleSlug = user.role.replace("_", "-");
      // Only super_admin can access other role dashboards.
      const isAuthorized = user.role === "super_admin" || userRoleSlug === role;
      
      if (!isAuthorized) {
        router.push(`/dashboard/${userRoleSlug}`);
      }
    }
  }, [isLoading, isAuthenticated, user, role, router]);

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gray-50">
        <Loader className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated || !dashboard) {
    return null;
  }

  const getIcon = (name: string) => {
    return iconMap[name] || LayoutDashboard;
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="flex h-screen bg-[var(--background)] text-gray-900 font-sans">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? "w-56" : "w-14"
        } bg-primary text-white transition-all duration-300 ease-in-out flex flex-col z-50 shadow-xl relative overflow-hidden`}
      >
        <div className="p-3 flex items-center justify-between relative z-10 border-b border-white/5">
          {isSidebarOpen && (
            <div className="flex items-center gap-1.5">
              <div className="w-7 h-7 bg-white/10 rounded-lg flex items-center justify-center border border-white/10">
                <GraduationCap size={16} className="text-secondary" />
              </div>
              <span className="text-base font-black tracking-tighter uppercase">Nepal<span className="text-secondary">CMS</span></span>
            </div>
          )}
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="p-1 hover:bg-white/10 rounded-lg transition-all"
          >
            {isSidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        <nav className="flex-1 mt-3 overflow-y-auto hide-scrollbar px-1.5 space-y-0.5 relative z-10">
          {dashboard.sidebar.map((item: string, idx: number) => {
            const Icon = getIcon(item);
            const href = `/dashboard/${role}${item === 'Dashboard' ? '' : `/${item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}`;
            const isActive = pathname === href;

            return (
              <Link 
                key={idx}
                href={href}
                className={`flex items-center ${isSidebarOpen ? "p-2" : "h-10 justify-center"} cursor-pointer rounded-lg transition-all duration-200 group ${
                  isActive 
                    ? "bg-secondary text-white shadow-md shadow-secondary/10" 
                    : "text-white/40 hover:text-white hover:bg-white/5"
                }`}
                title={!isSidebarOpen ? item : ""}
              >
                <div className="shrink-0 flex items-center justify-center">
                   <Icon size={16} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                {isSidebarOpen && (
                  <span className="ml-2.5 whitespace-nowrap font-bold text-[10px] tracking-wider uppercase">
                    {item}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/5 relative z-10">
          <div 
            onClick={handleLogout}
            className="flex items-center p-1.5 cursor-pointer hover:bg-white/5 rounded-lg transition-all text-white/40 hover:text-white group"
          >
            <LogOut size={16} />
            {isSidebarOpen && <span className="ml-2.5 font-bold text-[10px] uppercase tracking-wider">Logout</span>}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <header className="h-12 bg-[var(--card)] border-b border-gray-200 flex items-center justify-between px-4 z-40 sticky top-0">
          <div className="flex items-center gap-4">
             <div className="relative group hidden md:block">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={12} />
                <input 
                  type="text" 
                  placeholder="Global search..." 
                  className="pl-8 pr-4 py-1.5 bg-[var(--background)] border-none rounded-lg text-[11px] focus:outline-none focus:ring-1 focus:ring-primary/20 w-56 transition-all font-medium"
                />
             </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="relative p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg transition-all">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-secondary rounded-full border border-white"></span>
            </button>
            
            <div className="h-5 w-[1px] bg-gray-200 mx-1"></div>

            <div className="flex items-center gap-2.5 cursor-pointer hover:bg-gray-100 p-1 rounded-lg transition-all group">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-black text-gray-900 leading-tight">{user?.username}</span>
                <span className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">{user?.role.replace("_", " ")}</span>
              </div>
              <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center font-black text-white text-[11px] shadow-sm group-hover:scale-105 transition-transform">
                {user?.username.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 bg-[var(--background)] hide-scrollbar">
          {children}
        </div>
      </main>
    </div>
  );
}
