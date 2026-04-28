"use client";

import React, { useState } from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import mockData from "@/data/mockData.json";
import { Briefcase, UserCheck, UserX, Plus, Mail, Phone, Users } from "lucide-react";

export default function StaffHRPage() {
  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Role", accessor: "role" },
    { header: "Department", accessor: "dept" },
    { 
      header: "Status", 
      accessor: "status",
      render: (row: any) => (
        <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest ${
          row.status === 'Active' ? 'bg-green-100/50 text-green-700' : 'bg-red-100/50 text-red-700'
        }`}>
          {row.status}
        </span>
      )
    },
    {
      header: "Contact",
      accessor: "id",
      render: (row: any) => (
        <div className="flex items-center gap-1.5">
          <button className="p-1.5 bg-blue-50/50 text-blue-600 rounded-md hover:bg-blue-100 transition-colors">
            <Mail size={12} />
          </button>
          <button className="p-1.5 bg-green-50/50 text-green-600 rounded-md hover:bg-green-100 transition-colors">
            <Phone size={12} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">HR Management</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Manage teachers, administrative staff, and payroll</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20 hover:scale-105 transition-all">
          <Plus size={14} />
          Add Staff
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Staff" value="85" icon={Users} />
        <StatCard label="Teachers" value="62" icon={UserCheck} />
        <StatCard label="Admin Staff" value="18" icon={Briefcase} />
        <StatCard label="On Leave" value="5" icon={UserX} trend="+1" />
      </div>

      <DataTable 
        title="Employee Directory"
        columns={columns}
        data={mockData.staff}
      />
    </div>
  );
}
