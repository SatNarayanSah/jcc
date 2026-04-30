"use client";

import React, { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import { Home, Coffee, AlertCircle, Plus, Users, ShieldAlert } from "lucide-react";
import { apiClient, Room as ApiRoom } from "@/lib/api";

export default function HostelPage() {
  const [rooms, setRooms] = useState<ApiRoom[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const data = await apiClient.getRooms();
        setRooms(data);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load rooms");
      }
    };
    load();
  }, []);

  const roomColumns = [
    { header: "Room #", accessor: "id" },
    { header: "Type", accessor: "type" },
    { header: "Capacity", accessor: "capacity" },
    { header: "Occupied", accessor: "occupied" },
    { 
      header: "Status", 
      accessor: "status",
      render: (row: any) => (
        <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest ${
          row.status === 'Available' ? 'bg-green-100/50 text-green-700' : 'bg-red-100/50 text-red-700'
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
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Hostel Hub</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Manage accommodation, room allotment, and mess services</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20 hover:scale-105 transition-all">
          <Plus size={14} />
          Add Room
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Rooms" value={String(rooms.length)} icon={Home} />
        <StatCard label="Occupied Beds" value="-" icon={Users} />
        <StatCard label="Complaints" value="12" icon={AlertCircle} />
        <StatCard label="Security" value="Active" icon={ShieldAlert} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
           <DataTable 
             title="Room Inventory"
             columns={roomColumns}
             data={rooms}
           />
        </div>
        <div className="lg:col-span-1 bg-[var(--card)] p-4 rounded-xl border border-gray-100 shadow-sm">
           <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-widest mb-4 flex items-center gap-2">
             <Coffee className="text-secondary" size={16} />
             Mess Management
           </h3>
           <div className="space-y-4">
              <div className="p-3 bg-[var(--background)] border border-gray-100 rounded-lg">
                 <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Today's Special</p>
                 <p className="font-black text-gray-900 text-sm">Mutton Thali & Curd</p>
              </div>
              <div className="space-y-3">
                 <div className="space-y-1">
                    <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest">
                       <span className="text-gray-400">Breakfast Status</span>
                       <span className="text-green-600">Served</span>
                    </div>
                    <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                       <div className="bg-green-500 h-full w-full"></div>
                    </div>
                 </div>
                 <div className="space-y-1">
                    <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest">
                       <span className="text-gray-400">Lunch Status</span>
                       <span className="text-amber-600">In Progress</span>
                    </div>
                    <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                       <div className="bg-amber-500 h-full w-[65%]"></div>
                    </div>
                 </div>
              </div>
              <button className="w-full py-2 bg-primary text-white rounded-lg font-black uppercase tracking-widest text-[9px] hover:bg-primary/90 transition-all">Update Menu</button>
           </div>
        </div>
      </div>

      {error && <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">{error}</p>}
    </div>
  );
}
