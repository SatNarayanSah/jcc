"use client";

import React, { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import Modal from "@/components/Modal";
import StatCard from "@/components/StatCard";
import { UserPlus, Filter, MoreVertical, Eye, Edit, Trash2, Users, UserCheck, UserX } from "lucide-react";
import { apiClient, Program, Student as ApiStudent } from "@/lib/api";

export default function StudentsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [students, setStudents] = useState<ApiStudent[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await apiClient.getStudents({ limit: "100" });
        const programList = await apiClient.getAcademicPrograms();
        setStudents(result.students);
        setPrograms(programList);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load students");
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, []);

  const columns = [
    { header: "Roll", accessor: "rollNumber" },
    { header: "Name", accessor: "fullNameEn" },
    { header: "Program", accessor: "program", render: (row: any) => row.program?.name || "-" },
    { header: "Sem/Year", accessor: "currentSemester", render: (row: any) => row.currentSemester || row.currentYear || "-" },
    { 
      header: "Status", 
      accessor: "status",
      render: (row: any) => (
        <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest ${
          (row.status || "").toString().toLowerCase() === 'active' ? 'bg-green-100/50 text-green-700' : 'bg-red-100/50 text-red-700'
        }`}>
          {(row.status || "unknown").toString()}
        </span>
      )
    },
    {
      header: "Actions",
      accessor: "id",
      render: (row: any) => (
        <div className="flex items-center gap-1.5">
          <button className="p-1.5 hover:bg-gray-100 rounded-md text-gray-500 transition-colors">
            <Eye size={14} />
          </button>
          <button className="p-1.5 hover:bg-gray-100 rounded-md text-primary transition-colors">
            <Edit size={14} />
          </button>
          <button className="p-1.5 hover:bg-gray-100 rounded-md text-secondary transition-colors">
            <Trash2 size={14} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Student Records</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Manage all students enrolled in the college</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-secondary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-secondary/20 hover:scale-105 transition-all"
        >
          <UserPlus size={14} />
          Add Student
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Enrolled" value={String(students.length)} icon={Users} />
        <StatCard label="Active" value={String(students.filter(s => (s.status || '').toLowerCase() === 'active').length)} icon={UserCheck} />
        <StatCard label="Inactive" value={String(students.filter(s => (s.status || '').toLowerCase() !== 'active').length)} icon={UserX} />
        <StatCard label="Graduated" value={String(students.filter(s => (s.status || '').toLowerCase() === 'graduated').length)} icon={Users} />
      </div>

      <DataTable 
        title="Student List"
        columns={columns}
        data={students}
        actions={
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--background)] text-gray-600 rounded-lg font-bold text-[11px] hover:bg-gray-200 transition">
            <Filter size={14} />
            Filter
          </button>
        }
      />

      {isLoading && <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Loading...</p>}
      {error && <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">{error}</p>}

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Enroll New Student"
        footer={
          <div className="flex gap-2">
            <button onClick={() => setIsModalOpen(false)} className="px-4 py-1.5 text-gray-400 font-black uppercase tracking-widest text-[9px]">Cancel</button>
            <button className="px-6 py-2 bg-primary text-white rounded-lg font-black uppercase tracking-widest text-[9px] shadow-md">Save</button>
          </div>
        }
      >
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
            <input type="text" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" placeholder="e.g. Aayush Sharma" />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Program</label>
            <select className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm">
              <option value="">Select Program</option>
              {programs.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
            <input type="text" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" placeholder="98XXXXXXXX" />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
            <input type="email" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" placeholder="student@example.com" />
          </div>
        </div>
      </Modal>
    </div>
  );
}
