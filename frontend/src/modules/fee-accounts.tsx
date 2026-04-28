"use client";

import React, { useState } from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import mockData from "@/data/mockData.json";
import { Wallet, CreditCard, Banknote, History, Filter, Plus } from "lucide-react";

export default function FeeAccountsPage() {
  const columns = [
    { header: "Receipt #", accessor: "id" },
    { 
      header: "Student", 
      accessor: "studentId",
      render: (row: any) => {
        const student = mockData.students.find(s => s.id === row.studentId);
        return student?.name || row.studentId;
      }
    },
    { header: "Date", accessor: "date" },
    { 
      header: "Amount", 
      accessor: "amount",
      render: (row: any) => <span className="font-black text-gray-900">NPR {row.amount.toLocaleString()}</span>
    },
    { 
      header: "Method", 
      accessor: "method",
      render: (row: any) => (
        <span className="px-2 py-0.5 bg-gray-100/50 rounded-md text-[9px] font-black uppercase tracking-widest text-primary">
          {row.method}
        </span>
      )
    },
    {
      header: "Action",
      accessor: "id",
      render: (row: any) => (
        <button className="text-secondary font-black uppercase tracking-widest text-[9px] hover:underline">Print</button>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Finance Center</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Manage fee collection, structure, and college accounts</p>
        </div>
        <button className="flex items-center gap-2 bg-secondary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-secondary/20 hover:scale-105 transition-all">
          <CreditCard size={14} />
          Collect Fee
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Today's Collection" value="NPR 125,400" icon={Banknote} />
        <StatCard label="Monthly Revenue" value="NPR 4.5M" icon={Wallet} trend="+5%" />
        <StatCard label="Total Outstanding" value="NPR 2.1M" icon={History} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
           <DataTable 
             title="Recent Collections"
             columns={columns}
             data={mockData.fees.collections}
           />
        </div>
        <div className="lg:col-span-1 bg-[var(--card)] p-4 rounded-xl border border-gray-100 shadow-sm">
           <div className="flex items-center justify-between mb-4">
              <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Fee Structure</h3>
              <button className="p-1.5 bg-[var(--background)] text-primary rounded-lg hover:bg-primary hover:text-white transition-all">
                <Plus size={14} />
              </button>
           </div>
           <div className="space-y-2">
              {mockData.fees.categories.map((cat, i) => (
                <div key={i} className="p-3 bg-[var(--background)] border border-gray-100 rounded-lg flex items-center justify-between group hover:bg-white transition-all">
                   <div>
                     <p className="font-black text-gray-900 uppercase tracking-tighter text-[11px]">{cat.name}</p>
                     <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Global Category</p>
                   </div>
                   <p className="font-black text-primary text-[12px]">NPR {cat.amount.toLocaleString()}</p>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
