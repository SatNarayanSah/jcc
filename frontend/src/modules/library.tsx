"use client";

import React from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import mockData from "@/data/mockData.json";
import { Book, BookOpen, Clock, DollarSign, Plus, Search } from "lucide-react";

export default function LibraryPage() {
  const bookColumns = [
    { header: "Book ID", accessor: "id" },
    { header: "Title", accessor: "title" },
    { header: "Author", accessor: "author" },
    { header: "Category", accessor: "category" },
    { 
      header: "Status", 
      accessor: "status",
      render: (row: any) => (
        <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest ${
          row.status === 'Available' ? 'bg-green-100/50 text-green-700' : 'bg-amber-100/50 text-amber-700'
        }`}>
          {row.status}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Library Center</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Manage book catalog, issues, returns, and fines</p>
        </div>
        <div className="flex items-center gap-2">
           <button className="px-4 py-2 bg-[var(--card)] border border-gray-100 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-sm hover:shadow-md transition-all">Issue Book</button>
           <button className="bg-primary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20 hover:scale-105 transition-all">
             <Plus size={14} className="mr-1 inline" />
             Add Book
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Books" value="15,420" icon={Book} />
        <StatCard label="Issued" value="420" icon={BookOpen} trend="+12" />
        <StatCard label="Overdue" value="18" icon={Clock} trend="-2" />
        <StatCard label="Fine Coll." value="NPR 12.5K" icon={DollarSign} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
           <DataTable 
             title="Library Catalog"
             columns={bookColumns}
             data={mockData.library.books}
           />
        </div>
        <div className="lg:col-span-1 space-y-4">
           <div className="bg-[var(--card)] p-4 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-widest mb-4">Recent Issues</h3>
              <div className="space-y-2">
                 {mockData.library.issues.map((issue, i) => (
                   <div key={i} className="p-3 bg-[var(--background)] border border-gray-100 rounded-lg">
                      <p className="font-black text-gray-900 text-[11px] uppercase tracking-tight">Student: {issue.studentId}</p>
                      <p className="text-[9px] text-gray-500 font-bold uppercase mt-1">Book: {issue.bookId}</p>
                      <div className="flex items-center justify-between mt-2 text-[9px] font-black uppercase">
                         <span className="text-primary tracking-widest">Due: {issue.dueDate}</span>
                         <button className="text-secondary hover:underline">Return</button>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
           
           <div className="bg-primary p-6 rounded-xl shadow-xl shadow-primary/10 text-white relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/10 rounded-full blur-xl transition-all group-hover:scale-150"></div>
              <h3 className="text-lg font-black uppercase italic relative z-10">Library Portal</h3>
              <p className="text-white/60 text-[11px] mt-2 relative z-10 leading-relaxed">Self-service book reservations and catalog browsing for students.</p>
              <button className="mt-4 px-4 py-1.5 bg-secondary text-white rounded-lg font-black uppercase tracking-widest text-[9px] relative z-10 hover:bg-white hover:text-primary transition-all">Settings</button>
           </div>
        </div>
      </div>
    </div>
  );
}
