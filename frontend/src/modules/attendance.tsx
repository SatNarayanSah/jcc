"use client";

import React, { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import { CalendarCheck, Search, CheckCircle, XCircle, AlertCircle, Users, UserX, TrendingUp } from "lucide-react";
import { apiClient } from "@/lib/api";

export default function AttendancePage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [totalStudents, setTotalStudents] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const [attData, classData, studentStats] = await Promise.all([
          apiClient.getAttendance(),
          apiClient.getAcademicClasses(),
          apiClient.getStudents({ limit: '1' })
        ]);
        
        const arr = Array.isArray(attData) ? attData : attData?.records || attData?.attendance || [];
        setLogs(arr);
        setClasses(classData);
        setTotalStudents(studentStats.total || 0);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load attendance");
      }
    };
    load();
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const presentToday = logs.filter(l => l.dateAD?.startsWith(today) && l.status === 'P').length;
  const absentToday = logs.filter(l => l.dateAD?.startsWith(today) && l.status === 'A').length;

  const columns = [
    { header: "Date (BS)", accessor: "dateBS" },
    { 
      header: "Student", 
      accessor: "studentId",
      render: (row: any) => {
        return row.student?.fullNameEn || row.studentId || "-";
      }
    },
    { 
      header: "Class", 
      accessor: "classId",
      render: (row: any) => {
        return row.class?.section || row.classId || "-";
      }
    },
    { 
      header: "Status", 
      accessor: "status",
      render: (row: any) => (
        <div className="flex items-center gap-1.5">
          {(row.status || "").toString().toUpperCase() === 'P' ? (
            <span className="flex items-center gap-1 text-green-600 font-black uppercase text-[9px] tracking-widest bg-green-50/50 px-2 py-0.5 rounded-md">
              <CheckCircle size={10} /> Present
            </span>
          ) : (
            <span className="flex items-center gap-1 text-red-600 font-black uppercase text-[9px] tracking-widest bg-red-50/50 px-2 py-0.5 rounded-md">
              <XCircle size={10} /> Absent
            </span>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Attendance Hub</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Monitor and record daily student attendance</p>
        </div>
        <button className="bg-secondary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-secondary/20 hover:scale-105 transition-all">
          Mark Attendance
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Students" value={String(totalStudents)} icon={Users} />
        <StatCard label="Present Today" value={String(presentToday)} icon={CheckCircle} trend="Live" />
        <StatCard label="Absent" value={String(absentToday)} icon={UserX} color="text-red-500" />
        <StatCard label="Avg Rate" value={totalStudents > 0 ? `${((presentToday / totalStudents) * 100).toFixed(1)}%` : "0%"} icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Filters */}
        <div className="lg:col-span-2 bg-[var(--card)] p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-end gap-3">
          <div className="flex-1 w-full space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Select Class</label>
            <select className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg focus:ring-1 focus:ring-primary/20 font-bold text-sm">
              <option value="">All Classes</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.program?.name || "Program"} {c.semester ? `Sem ${c.semester}` : `Year ${c.year || "-"}`} - {c.section}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1 w-full space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Select Date</label>
            <input type="date" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg focus:ring-1 focus:ring-primary/20 font-bold text-sm" />
          </div>
          <button className="px-6 py-2 bg-primary text-white rounded-lg font-black uppercase tracking-widest text-[10px] h-10">Filter</button>
        </div>

        {/* Low Attendance Alert */}
        <div className="bg-[var(--card)] p-4 rounded-xl border border-gray-100 shadow-sm">
           <h3 className="text-[11px] font-black text-gray-900 mb-3 flex items-center gap-2 uppercase tracking-wider">
             <AlertCircle className="text-amber-500" size={14} />
             Low Attendance Alert
           </h3>
           <div className="space-y-2">
              {[
                { name: "Aayush Sharma", percent: "75%", class: "CSIT 1st" },
                { name: "Chirag Gupta", percent: "72%", class: "BBS 2nd" }
              ].map((std, i) => (
                <div key={i} className="flex items-center justify-between p-2 bg-red-50/30 border border-red-100/50 rounded-lg">
                   <div>
                     <p className="font-black text-gray-900 text-[11px] leading-tight">{std.name}</p>
                     <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{std.class}</p>
                   </div>
                   <span className="text-red-700 font-black text-sm">{std.percent}</span>
                </div>
              ))}
           </div>
        </div>
      </div>

      <DataTable 
        title="Attendance Logs"
        columns={columns}
        data={logs}
      />
      {error && <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">{error}</p>}
    </div>
  );
}
