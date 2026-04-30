"use client";

import React, { useEffect, useState } from "react";
import { PieChart, FileText, Download, TrendingUp, Users, Wallet, GraduationCap } from "lucide-react";
import { apiClient } from "@/lib/api";

export default function ReportsPage() {
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const s = await apiClient.getDashboardStats();
        setStats(s);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load dashboard stats");
      }
    };
    load();
  }, []);

  const reportTypes = [
    { name: "Academic Performance", desc: "Student GPA, pass/fail ratios, and analysis.", icon: GraduationCap, color: "bg-blue-50/50 text-blue-600" },
    { name: "Financial Audit", desc: "Revenue, fee collection, and outstanding dues.", icon: Wallet, color: "bg-green-50/50 text-green-600" },
    { name: "Attendance Summary", desc: "Monthly staff and student attendance %.", icon: Users, color: "bg-amber-50/50 text-amber-600" },
    { name: "Staff Payroll", desc: "Salary disbursement and tax reports.", icon: FileText, color: "bg-primary/5 text-primary" }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Reports & Analytics</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Generate and export comprehensive college data reports</p>
        </div>
        <button className="flex items-center gap-2 bg-secondary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-secondary/20 hover:scale-105 transition-all">
          <Download size={14} />
          Export All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reportTypes.map((report, i) => (
          <div key={i} className="bg-[var(--card)] p-4 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4 group hover:shadow-md transition-all cursor-pointer">
             <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${report.color}`}>
                <report.icon size={20} />
             </div>
             <div className="flex-1">
                <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight">{report.name}</h3>
                <p className="text-gray-400 font-bold text-[10px] mt-1 leading-tight">{report.desc}</p>
                <div className="mt-4 flex items-center gap-2">
                   <button className="px-3 py-1 bg-gray-900 text-white rounded-md font-black uppercase tracking-widest text-[8px]">View</button>
                   <button className="px-3 py-1 bg-[var(--background)] text-gray-500 rounded-md font-black uppercase tracking-widest text-[8px] hover:bg-primary hover:text-white transition-all">Download</button>
                </div>
             </div>
          </div>
        ))}
      </div>

      <div className="bg-[var(--card)] p-6 rounded-xl border border-gray-100 shadow-md relative overflow-hidden">
         <div className="absolute top-0 right-0 p-6 opacity-5">
            <PieChart size={120} />
         </div>
         <div className="relative z-10">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-6 flex items-center gap-2">
               <div className="w-1.5 h-4 bg-secondary rounded-full"></div>
               Analytics Overview
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="space-y-3">
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Enrollment Growth</p>
                  <div className="flex items-end gap-2">
                     <span className="text-3xl font-black text-gray-900 leading-none">+12%</span>
                     <TrendingUp className="text-green-500 mb-1" size={16} />
                  </div>
                  <p className="text-[10px] text-gray-500 font-bold leading-tight">Year-over-year increase in new student admissions.</p>
               </div>
               <div className="space-y-3">
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Financial Health</p>
                  <div className="flex items-end gap-2">
                     <span className="text-3xl font-black text-gray-900 leading-none">94%</span>
                     <div className="h-2 w-12 bg-gray-100 rounded-full mb-1.5 overflow-hidden">
                        <div className="h-full w-[94%] bg-primary"></div>
                     </div>
                  </div>
                  <p className="text-[10px] text-gray-500 font-bold leading-tight">Fee collection efficiency for the current year.</p>
               </div>
               <div className="space-y-3">
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Academic Success</p>
                  <div className="flex items-end gap-2">
                     <span className="text-3xl font-black text-gray-900 leading-none">3.2</span>
                     <span className="text-[9px] font-black text-primary mb-1 uppercase tracking-tighter">AVG GPA</span>
                  </div>
                  <p className="text-[10px] text-gray-500 font-bold leading-tight">Overall student GPA across all college programs.</p>
               </div>
            </div>
            {stats && (
              <pre className="mt-6 text-[10px] font-bold text-gray-500 bg-[var(--background)] border border-gray-100 rounded-lg p-3 overflow-auto max-h-48">
                {JSON.stringify(stats, null, 2)}
              </pre>
            )}
         </div>
      </div>

      {error && <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">{error}</p>}
    </div>
  );
}
