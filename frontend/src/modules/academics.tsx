"use client";

import React from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import mockData from "@/data/mockData.json";
import { BookOpen, Plus, GraduationCap, Clock, Award } from "lucide-react";

export default function AcademicsPage() {
  const columns = [
    { header: "Program Name", accessor: "name" },
    { header: "Faculty", accessor: "faculty" },
    { header: "Duration", accessor: "duration" },
    { 
      header: "System", 
      accessor: "type",
      render: (row: any) => (
        <span className="px-2 py-0.5 bg-gray-100/50 rounded-md text-[9px] font-black uppercase tracking-widest text-gray-600">
          {row.type}
        </span>
      )
    },
    {
      header: "Action",
      accessor: "id",
      render: (row: any) => (
        <button className="text-secondary font-black uppercase tracking-widest text-[9px] hover:underline">View Subjects</button>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Academic Setup</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Configure faculties, programs, and courses</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20 hover:scale-105 transition-all">
          <Plus size={14} />
          New Program
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Faculties" value="5" icon={GraduationCap} />
        <StatCard label="Programs" value="12" icon={BookOpen} />
        <StatCard label="Subjects" value="180" icon={Award} />
        <StatCard label="Periods" value="8" icon={Clock} />
      </div>

      <DataTable 
        title="Program Catalog"
        columns={columns}
        data={mockData.programs}
      />
    </div>
  );
}
