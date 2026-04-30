"use client";

import React, { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import { Book, BookOpen, Clock, DollarSign, Plus, Search } from "lucide-react";
import { apiClient, Book as ApiBook } from "@/lib/api";

export default function LibraryPage() {
  const [books, setBooks] = useState<ApiBook[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const data = await apiClient.getBooks({ limit: "200" });
        setBooks(data);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load books");
      }
    };
    load();
  }, []);

  const bookColumns = [
    { header: "Book ID", accessor: "id" },
    { header: "Title", accessor: "title", render: (row: any) => row.title || row.name || "-" },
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
        <StatCard label="Total Books" value={String(books.length)} icon={Book} />
        <StatCard label="Issued" value={String(books.filter(b => (b.status || '').toLowerCase() !== 'available').length)} icon={BookOpen} />
        <StatCard label="Overdue" value="-" icon={Clock} />
        <StatCard label="Fine Coll." value="-" icon={DollarSign} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
           <DataTable 
             title="Library Catalog"
             columns={bookColumns}
             data={books}
           />
        </div>
        <div className="lg:col-span-1 space-y-4">
           <div className="bg-[var(--card)] p-4 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-widest mb-4">Recent Issues</h3>
              <div className="space-y-2">
                <div className="p-3 bg-[var(--background)] border border-gray-100 rounded-lg">
                  <p className="text-[10px] font-bold text-gray-500">Issue/return history is not yet surfaced in the UI.</p>
                </div>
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

      {error && <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">{error}</p>}
    </div>
  );
}
