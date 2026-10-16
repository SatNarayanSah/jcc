"use client";

import React, { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import Modal from "@/components/Modal";
import StatCard from "@/components/StatCard";
import { apiClient, Program, Student as ApiStudent } from "@/lib/api";
import { Button, SelectionList, Card } from "@/components/ui";

export default function StudentsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [students, setStudents] = useState<ApiStudent[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const [result, programList, departmentList] = await Promise.all([
          apiClient.getStudents({ limit: "100" }),
          apiClient.getAcademicPrograms(),
          apiClient.getDepartments()
        ]);
        setStudents(result.students);
        setPrograms(programList);
        setDepartments(departmentList);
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
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="uppercase tracking-widest text-[10px]"
          variant="secondary"
        >
          <UserPlus size={14} className="mr-2" />
          Add Student
        </Button>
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
          <Button 
            variant="ghost" 
            size="sm"
            className="text-[11px] bg-[var(--background)] hover:bg-gray-200"
          >
            <Filter size={14} className="mr-1.5" />
            Filter
          </Button>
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
            <Button onClick={() => setIsModalOpen(false)} variant="ghost" className="text-[9px] uppercase tracking-widest">Cancel</Button>
            <Button className="text-[9px] uppercase tracking-widest px-8">Save</Button>
          </div>
        }
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">First Name</label>
            <input type="text" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" placeholder="e.g. Aayush" />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Last Name</label>
            <input type="text" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" placeholder="e.g. Sharma" />
          </div>
          <SelectionList
            label="Gender"
            value=""
            placeholder="Select Gender"
            options={[
              { label: "Male", value: "male" },
              { label: "Female", value: "female" },
              { label: "Other", value: "other" },
            ]}
            onChange={() => {}}
          />
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Date of Birth</label>
            <input type="date" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
            <input type="text" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" placeholder="98XXXXXXXX" />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
            <input type="email" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" placeholder="student@example.com" />
          </div>
          <div className="space-y-1 md:col-span-3">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Address</label>
            <input type="text" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" placeholder="Full Address" />
          </div>
          <SelectionList
            label="Program"
            value=""
            placeholder="Select Program"
            options={programs.map(p => ({ label: p.name, value: p.id }))}
            onChange={() => {}}
          />
          <SelectionList
            label="Department"
            value=""
            placeholder="Select Department"
            options={departments.map(d => ({ label: d.name, value: d.id }))}
            onChange={() => {}}
          />
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Current Semester</label>
            <input type="number" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" placeholder="1" min="1" max="8" />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Enrollment Year</label>
            <input type="number" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" placeholder="2026" />
          </div>
        </div>
      </Modal>
    </div>
  );
}
