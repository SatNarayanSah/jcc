"use client";

import React, { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import { GraduationCap, FileText, Calendar, Plus, Award, AlertCircle } from "lucide-react";
import { apiClient, Exam as ApiExam } from "@/lib/api";

export default function ExaminationsPage() {
  const [exams, setExams] = useState<ApiExam[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const data = await apiClient.getExams({ limit: "50" });
        setExams(data);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load exams");
      }
    };
    load();
  }, []);

  const scheduleColumns = [
    { header: "Exam Name", accessor: "name" },
    { header: "Created", accessor: "createdAt", render: (row: any) => (row.createdAt ? new Date(row.createdAt).toLocaleDateString() : "-") },
    { 
      header: "Status", 
      accessor: "status",
      render: (row: any) => (
        <span className="px-2 py-0.5 bg-blue-50/50 text-blue-700 rounded-md text-[9px] font-black uppercase tracking-widest">
          {row.status || (row.isPublished ? "Published" : "Draft")}
        </span>
      )
    },
    {
      header: "Action",
      accessor: "id",
      render: () => (
        <button className="text-secondary font-black uppercase tracking-widest text-[9px] hover:underline">Manage</button>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Examination Cell</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Manage exam schedules, marks entry, and result publication</p>
        </div>
        <button className="flex items-center gap-2 bg-secondary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-secondary/20 hover:scale-105 transition-all">
          <Plus size={14} />
          Create New Exam
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Exams" value={String(exams.length)} icon={Calendar} />
        <StatCard label="Results Pending" value={String(exams.filter(e => !e.isPublished).length)} icon={FileText} />
        <StatCard label="Avg Pass Rate" value="88.4%" icon={Award} trend="+1.2%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
           <DataTable 
             title="Active Schedules"
             columns={scheduleColumns}
             data={exams}
           />
        </div>
        <div className="lg:col-span-1 bg-[var(--card)] p-4 rounded-xl border border-gray-100 shadow-sm">
           <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-wider mb-4">Quick Marks Entry</h3>
           <div className="space-y-4">
              <div className="p-3 bg-indigo-50/30 rounded-lg border border-indigo-100 flex items-center gap-3">
                 <AlertCircle className="text-primary" size={16} />
                 <p className="text-[10px] font-bold text-gray-600 leading-tight">Select a program and subject to start entering internal marks.</p>
              </div>
              <div className="space-y-2">
                 <select className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-[12px]">
                    <option>Select Exam</option>
                    <option>1st Mid Term 2081</option>
                 </select>
                 <select className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-[12px]">
                    <option>Select Subject</option>
                    <option>Calculus I</option>
                    <option>Physics II</option>
                 </select>
              </div>
              <button className="w-full py-2 bg-primary text-white rounded-lg font-black uppercase tracking-widest text-[9px] shadow-md">Proceed</button>
           </div>
        </div>
      </div>

      <div className="bg-[var(--card)] p-6 rounded-xl border border-gray-100 shadow-sm">
         <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-widest mb-4 flex items-center gap-2">
            <div className="w-1 h-4 bg-primary rounded-full"></div>
            Grading System (TU/NEB)
         </h3>
         <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {[
              { g: "A+", p: "4.0", m: "90-100" },
              { g: "A", p: "3.7", m: "85-89" },
              { g: "B+", p: "3.3", m: "80-84" },
              { g: "B", p: "3.0", m: "75-79" },
              { g: "C+", p: "2.7", m: "70-74" }
            ].map((grade, i) => (
              <div key={i} className="p-3 bg-[var(--background)] rounded-lg text-center border border-gray-100">
                 <p className="text-lg font-black text-primary leading-none">{grade.g}</p>
                 <p className="text-[9px] text-gray-400 font-bold mt-1 uppercase tracking-tighter">{grade.p} GP</p>
                 <p className="text-[9px] text-gray-900 font-black mt-1">{grade.m}%</p>
              </div>
            ))}
         </div>
      </div>

      {error && <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">{error}</p>}
    </div>
  );
}
