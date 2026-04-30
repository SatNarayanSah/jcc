"use client";

import React, { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import Modal from "@/components/Modal";
import StatCard from "@/components/StatCard";
import { UserCheck, UserPlus, ClipboardList, CheckCircle2, XCircle } from "lucide-react";
import { apiClient, Inquiry as ApiInquiry } from "@/lib/api";

export default function AdmissionPage() {
  const [inquiries, setInquiries] = useState<ApiInquiry[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const res = await apiClient.getInquiries({ limit: "50" });
        setInquiries(res.inquiries);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load inquiries");
      }
    };
    load();
  }, []);

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Applicant Name", accessor: "name" },
    { header: "Program", accessor: "program" },
    { header: "Date", accessor: "date" },
    { 
      header: "Status", 
      accessor: "status",
      render: (row: any) => (
        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
          row.status === 'Applied' ? 'bg-blue-100/50 text-blue-700' : 'bg-amber-100/50 text-amber-700'
        }`}>
          {row.status}
        </span>
      )
    },
    {
      header: "Action",
      accessor: "id",
      render: (row: any) => (
        <div className="flex items-center gap-2">
          <button className="p-1.5 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors" title="Approve">
            <CheckCircle2 size={14} />
          </button>
          <button className="p-1.5 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors" title="Reject">
            <XCircle size={14} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase">Admission Center</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px]">Manage inquiries and student applications</p>
        </div>
        <div className="flex items-center gap-2">
           <button className="px-4 py-2 bg-[var(--card)] border border-gray-100 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-sm hover:shadow-md transition-all">Export</button>
           <button className="bg-primary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20 hover:scale-105 transition-all">New Inquiry</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Total Inquiries" value="145" icon={ClipboardList} />
        <StatCard label="Pending Apps" value="24" icon={UserPlus} />
        <StatCard label="Admitted Month" value="85" icon={UserCheck} />
      </div>

      <DataTable 
        title="Pending Applications"
        columns={columns}
        data={inquiries}
      />
      {error && <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">{error}</p>}
    </div>
  );
}
