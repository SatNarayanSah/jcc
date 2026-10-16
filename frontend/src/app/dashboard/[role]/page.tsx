"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  Users, UserCheck, CalendarCheck, Wallet, Activity, Banknote, Clock, 
  Coins, AlertCircle, TrendingUp, FileText, Book, BookOpen, DollarSign, 
  Video, UserX, FileEdit, Calendar, CheckCircle, TrendingDown, 
  MessageSquare, GraduationCap, CreditCard, Star, Bell, Home,  
  Coffee, Truck, AlertTriangle, Droplets, ChevronRight
} from "lucide-react";
import dashboardsData from "@/data/dashboards.json";
import StatCard from "@/components/StatCard";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { apiClient } from "@/lib/api";
import { useState, useEffect } from "react";
import { Button, SelectionList, Card } from "@/components/ui";

const iconMap: Record<string, any> = {
  Users, UserCheck, CalendarCheck, Wallet, Activity, Banknote, Clock, 
  Coins, AlertCircle, TrendingUp, FileText, Book, BookOpen, DollarSign, 
  Video, UserX, FileEdit, Calendar, CheckCircle, TrendingDown, 
  MessageSquare, GraduationCap, CreditCard, Star, Bell, Home,  
  Coffee, Truck, AlertTriangle, Droplets
};

export default function RoleDashboard() {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;
  const { user } = useAuth();
  const [stats, setStats] = useState<any[]>([]);
  const [weeklyRevenue, setWeeklyRevenue] = useState<number[]>([]);
  const [notices, setNotices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const dashboard = (dashboardsData.roles as any)[role];

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        if (role === 'admin' || role === 'super-admin') {
          const dashboardStats = await apiClient.getDashboardStats();
          const latestNotices = await apiClient.getNotices({ limit: '3' });
          
          setNotices(latestNotices);
          setWeeklyRevenue(dashboardStats.weeklyRevenue || []);
          
          // Map backend stats to dashboard format
          const mappedStats = [
            { 
              label: "Total Enrollment", 
              value: dashboardStats.totalStudents?.toString() || "0", 
              icon: "Users",
              
            },
            { 
              label: "Active Staff", 
              value: dashboardStats.totalStaff?.toString() || "0", 
              icon: "UserCheck",
             
            },
            { 
              label: "Present Today", 
              value: dashboardStats.presentToday?.toString() || "0", 
              icon: "CalendarCheck",
              
            },
            { 
              label: "Monthly Revenue", 
              value: `NPR ${((dashboardStats.totalRevenue || 0) / 1000).toFixed(1)}K`, 
              icon: "Wallet",
             
            }
          ];
          setStats(mappedStats);
        } else {
          // Fallback to static data for other roles for now
          setStats(dashboard?.stats || []);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
        setStats(dashboard?.stats || []);
      } finally {
        setIsLoading(false);
      }
    };

    if (dashboard) {
      fetchData();
    }
  }, [role, dashboard]);

  const handleAction = (action: string) => {
    const actionMap: Record<string, string> = {
      "Add New Student": "admission",
      "Collect Fee": "fee-accounts",
      "Mark Attendance": "attendance",
      "Post Notice": "notice-communication",
      "Generate Report": "reports",
      "View Reports": "reports",
      "Staff Management": "staff-hr",
      "Approve Leaves": "staff-hr",
      "Send Announcements": "notice-communication",
      "Issue Book": "library",
      "Return Book": "library",
      "Enter Marks": "examinations",
      "Pay Fee Online": "fee-accounts",
      "View Results": "examinations",
      "Download Admit Card": "examinations",
      "Submit Assignment": "academics",
      "Message Teacher": "notice-communication",
      "View Notice Board": "notice-communication",
      "Assign Route": "transport",
      "Assign Room": "hostel"
    };

    const moduleSlug = actionMap[action];
    if (moduleSlug) {
      router.push(`/dashboard/${role}/${moduleSlug}`);
    } else {
      // If no mapping, try a generic slug conversion
      const genericSlug = action.toLowerCase().replace(/ /g, "-");
      router.push(`/dashboard/${role}/${genericSlug}`);
    }
  };

  if (!dashboard) return null;

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-2xl font-black text-primary tracking-tight uppercase leading-none">
            Dashboard <span className="text-gray-300 font-light mx-2">/</span> Overview
          </h2>
          <p className="text-gray-400 font-bold mt-2 uppercase tracking-widest text-[10px]">
            Welcome, <span className="text-secondary">{user?.username || "Admin User"}</span>. Here is your summary.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-[var(--card)] px-4 py-2 rounded-lg shadow-sm border border-gray-100 flex items-center gap-3">
             <Calendar className="text-primary" size={16} />
             <div className="flex flex-col">
               <span className="text-[9px] text-gray-400 font-black uppercase leading-tight">
                 {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
               </span>
             </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {(stats.length > 0 ? stats : dashboard.stats).map((stat: any, idx: number) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <StatCard 
              label={stat.label}
              value={stat.value}
              trend={stat.trend}
              icon={iconMap[stat.icon] || Activity}
              loading={isLoading}
            />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card className="lg:col-span-1 border-none shadow-sm">
          <h3 className="text-[12px] font-black text-gray-900 mb-6 flex items-center gap-2 uppercase tracking-wider">
            <div className="w-1.5 h-4 bg-secondary rounded-full"></div>
            Quick Actions
          </h3>
          <div className="space-y-2">
            {dashboard.quickActions.map((action: string, idx: number) => (
              <Button 
                key={idx}
                variant="ghost"
                onClick={() => handleAction(action)}
                className="w-full flex items-center justify-between p-3.5 bg-[var(--background)] hover:bg-primary hover:text-white group border-none shadow-none text-left"
              >
                <span className="font-bold text-[11px] uppercase tracking-wider">{action}</span>
                <ChevronRight size={14} className="text-gray-400 group-hover:text-white transition-transform group-hover:translate-x-1" />
              </Button>
            ))}
          </div>
        </Card>

        {/* Charts & Activity */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[var(--card)] p-5 rounded-xl shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between mb-6">
               <h3 className="text-[12px] font-black text-gray-900 flex items-center gap-2 uppercase tracking-wider">
                 <div className="w-1.5 h-4 bg-primary rounded-full"></div>
                 Performance Insight
               </h3>
               <SelectionList
                 className="w-32"
                 value="Last 7 Days"
                 options={[
                   { label: "Last 7 Days", value: "Last 7 Days" },
                   { label: "Last 30 Days", value: "Last 30 Days" },
                 ]}
                 onChange={() => {}}
               />
            </div>
            <div className="h-48 w-full bg-[var(--background)] rounded-xl flex items-end justify-around p-6 border border-gray-50">
              {(weeklyRevenue.length > 0 ? weeklyRevenue : [40, 70, 45, 90, 65, 80, 55]).map((val, i) => {
                const max = Math.max(...(weeklyRevenue.length > 0 ? weeklyRevenue : [100]));
                const h = weeklyRevenue.length > 0 ? (val / (max || 1)) * 100 : val;
                return (
                  <div key={i} className="group relative w-10 flex flex-col items-center">
                    <div className="absolute -top-6 bg-primary text-white text-[8px] font-black px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {weeklyRevenue.length > 0 ? `NPR ${val}` : `${val}%`}
                    </div>
                    <div 
                      className="w-full bg-primary rounded-t-md opacity-80 group-hover:opacity-100 group-hover:bg-secondary transition-all cursor-pointer shadow-sm" 
                      style={{ height: `${Math.max(h, 5)}%` }}
                    ></div>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-around mt-4 text-[9px] text-gray-400 font-black uppercase tracking-widest px-2">
              <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
            </div>
          </motion.div>

          <Card className="border-none shadow-sm">
            <h3 className="text-[12px] font-black text-gray-900 mb-6 flex items-center gap-2 uppercase tracking-wider">
              <div className="w-1.5 h-4 bg-secondary rounded-full"></div>
              Live Feed
            </h3>
            <div className="space-y-4">
              {notices.length > 0 ? (
                notices.map((notice, i) => (
                  <div key={notice.id} className="flex items-center p-3 hover:bg-[var(--background)] rounded-xl transition-all border border-transparent hover:border-gray-100 group">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 transition-transform group-hover:scale-105 text-blue-500 bg-blue-50/50`}>
                      <Bell size={18} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[11px] font-black text-gray-900 group-hover:text-primary transition-colors uppercase tracking-tight">{notice.title}</p>
                      <p className="text-[10px] text-gray-500 font-bold mt-0.5">{notice.content.substring(0, 60)}...</p>
                      <p className="text-[8px] text-gray-300 font-black uppercase tracking-widest mt-1">
                        {new Date(notice.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-[8px] px-3 py-1 bg-secondary/5 rounded-md hover:bg-secondary hover:text-white transition-all uppercase tracking-widest">View</Button>
                  </div>
                ))
              ) : (
                [
                  { title: "Admission Fee Collected", time: "2 hours ago", desc: "Student #2041 paid fee", icon: Wallet, color: "text-green-500 bg-green-50/50" },
                  { title: "Notice Published", time: "5 hours ago", desc: "Exam routine for BBS 1st", icon: Bell, color: "text-blue-500 bg-blue-50/50" },
                  { title: "New Book Added", time: "Yesterday", desc: "Added 'Calculus' to Library", icon: Book, color: "text-amber-500 bg-amber-50/50" }
                ].map((act, i) => (
                  <div key={i} className="flex items-center p-3 hover:bg-[var(--background)] rounded-xl transition-all border border-transparent hover:border-gray-100 group">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 transition-transform group-hover:scale-105 ${act.color}`}>
                      <act.icon size={18} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[11px] font-black text-gray-900 group-hover:text-primary transition-colors uppercase tracking-tight">{act.title}</p>
                      <p className="text-[10px] text-gray-500 font-bold mt-0.5">{act.desc}</p>
                      <p className="text-[8px] text-gray-300 font-black uppercase tracking-widest mt-1">{act.time}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-[8px] px-3 py-1 bg-secondary/5 rounded-md hover:bg-secondary hover:text-white transition-all uppercase tracking-widest">Details</Button>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
