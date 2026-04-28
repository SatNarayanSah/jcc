"use client";

import React from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import mockData from "@/data/mockData.json";
import { Bell, Mail, MessageSquare, Send, Plus, Megaphone } from "lucide-react";

export default function NoticePage() {
  const noticeColumns = [
    { header: "Date", accessor: "date" },
    { header: "Title", accessor: "title" },
    { 
      header: "Audience", 
      accessor: "id",
      render: () => (
        <span className="px-2 py-0.5 bg-blue-50/50 text-blue-700 rounded-md text-[9px] font-black uppercase tracking-widest">
          All
        </span>
      )
    },
    {
      header: "Action",
      accessor: "id",
      render: () => (
        <button className="text-secondary font-black uppercase tracking-widest text-[9px] hover:underline">Edit</button>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Communication Center</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Broadcast notices and manage messages</p>
        </div>
        <button className="flex items-center gap-2 bg-secondary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-secondary/20 hover:scale-105 transition-all">
          <Send size={14} />
          Broadcast
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Unread Messages" value="12" icon={Mail} />
        <StatCard label="Active Notices" value="5" icon={Megaphone} />
        <StatCard label="Parent Queries" value="8" icon={MessageSquare} trend="+2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
           <DataTable 
             title="Published Notices"
             columns={noticeColumns}
             data={mockData.notices}
           />
        </div>
        <div className="lg:col-span-1 bg-[var(--card)] p-4 rounded-xl border border-gray-100 shadow-sm">
           <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-widest mb-4">Post Notice</h3>
           <div className="space-y-3">
              <div className="space-y-1">
                 <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Title</label>
                 <input type="text" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg focus:ring-1 focus:ring-primary/20 font-bold text-[12px]" placeholder="Enter title..." />
              </div>
              <div className="space-y-1">
                 <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Content</label>
                 <textarea className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg focus:ring-1 focus:ring-primary/20 font-bold h-24 text-[12px]" placeholder="Write notice here..."></textarea>
              </div>
              <button className="w-full py-2 bg-primary text-white rounded-lg font-black uppercase tracking-widest text-[9px] shadow-md">Post Notice</button>
           </div>
        </div>
      </div>
    </div>
  );
}
