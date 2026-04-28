"use client";

import React from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import { Package, Plus, AlertCircle, TrendingUp, History } from "lucide-react";

export default function InventoryPage() {
  const inventoryData = [
    { id: "INV001", name: "Dell Latitude 5420", category: "IT Assets", qty: 25, status: "In Stock" },
    { id: "INV002", name: "Whiteboard Markers", category: "Stationery", qty: 120, status: "Low Stock" },
    { id: "INV003", name: "Scientific Calculator", category: "Lab Equipment", qty: 15, status: "In Stock" }
  ];

  const columns = [
    { header: "Asset ID", accessor: "id" },
    { header: "Item Name", accessor: "name" },
    { header: "Category", accessor: "category" },
    { header: "Qty", accessor: "qty" },
    { 
      header: "Status", 
      accessor: "status",
      render: (row: any) => (
        <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest ${
          row.status === 'In Stock' ? 'bg-green-100/50 text-green-700' : 'bg-red-100/50 text-red-700'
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
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Inventory Center</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Track college assets, lab equipment, and supplies</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20 hover:scale-105 transition-all">
          <Plus size={14} />
          Add Item
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Assets" value="1,250" icon={Package} />
        <StatCard label="Low Stock" value="8" icon={AlertCircle} trend="+2" />
        <StatCard label="Added Month" value="24" icon={TrendingUp} />
        <StatCard label="Total Value" value="NPR 1.8M" icon={History} />
      </div>

      <DataTable 
        title="Asset Register"
        columns={columns}
        data={inventoryData}
      />
    </div>
  );
}
