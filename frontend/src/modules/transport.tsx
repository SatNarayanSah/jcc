"use client";

import React, { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import { Truck, MapPin, Users, AlertTriangle, Plus, Droplets } from "lucide-react";
import { apiClient, Vehicle as ApiVehicle } from "@/lib/api";

export default function TransportPage() {
  const [vehicles, setVehicles] = useState<ApiVehicle[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const data = await apiClient.getVehicles();
        setVehicles(data);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load vehicles");
      }
    };
    load();
  }, []);

  const routeColumns = [
    { header: "Vehicle ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Number", accessor: "vehicleNumber" },
    { header: "Type", accessor: "type" },
    {
      header: "Status",
      accessor: "id",
      render: (row: any) => (
        <span className="px-2 py-0.5 bg-green-100/50 text-green-700 rounded-md text-[9px] font-black uppercase tracking-widest">
          {row.status || "Active"}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Transport Services</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Manage routes, vehicles, and student transit</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20 hover:scale-105 transition-all">
          <Plus size={14} />
          New Route
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Vehicles" value={String(vehicles.length)} icon={Truck} />
        <StatCard label="Passengers" value="450" icon={Users} />
        <StatCard label="Fuel Exp." value="NPR 45K" icon={Droplets} trend="+2%" />
        <StatCard label="Alerts" value="2" icon={AlertTriangle} trend="-1" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
           <DataTable 
             title="Transit Logs"
             columns={routeColumns}
             data={vehicles}
           />
        </div>
        <div className="lg:col-span-1 bg-[var(--card)] p-4 rounded-xl border border-gray-100 shadow-sm">
           <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-widest mb-4 flex items-center gap-2">
             <MapPin className="text-secondary" size={16} />
             Live Tracking
           </h3>
           <div className="aspect-video bg-[var(--background)] rounded-xl relative overflow-hidden flex items-center justify-center border border-gray-100">
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.google.com/maps/vt/pb=!1m4!1m3!1i12!2i2360!3i1612!2m3!1e0!2sm!3i420120488!3m8!2sen!3sus!5e1105!12m4!1e68!2m2!1sset!2sRoadmap!4e0!5m1!1f2!6m8!1e12!2m2!1ssvv!2s100!3m1!7e81!4m5!2s1e1!2s1e3!5m1!1f2!6m2!1f2!2ff')] bg-cover"></div>
              <div className="relative z-10 flex flex-col items-center">
                 <Truck className="text-primary animate-bounce" size={24} />
                 <p className="text-[8px] font-black text-primary uppercase tracking-widest mt-1">GPS Active</p>
              </div>
           </div>
           <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between p-2.5 bg-[var(--background)] border border-gray-100 rounded-lg">
                 <span className="text-[9px] font-black uppercase text-gray-500 tracking-widest">Bus 04 (A)</span>
                 <span className="text-[9px] font-black uppercase text-green-600 tracking-widest">In Motion</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-[var(--background)] border border-gray-100 rounded-lg">
                 <span className="text-[9px] font-black uppercase text-gray-500 tracking-widest">Van 01 (B)</span>
                 <span className="text-[9px] font-black uppercase text-amber-600 tracking-widest">Stopped</span>
              </div>
           </div>
        </div>
      </div>

      {error && <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">{error}</p>}
    </div>
  );
}
