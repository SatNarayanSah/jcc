"use client";

import React, { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import { apiClient, Payment as ApiPayment, FeeStructure as ApiFeeStructure } from "@/lib/api";
import { Button, Card } from "@/components/ui";

export default function FeeAccountsPage() {
  const [payments, setPayments] = useState<ApiPayment[]>([]);
  const [fees, setFees] = useState<ApiFeeStructure[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const [p, f] = await Promise.all([apiClient.getPayments({ limit: "50" }), apiClient.getFeeStructures({ limit: "50" })]);
        setPayments(p);
        setFees(f);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load finance data");
      }
    };
    load();
  }, []);

  const columns = [
    { header: "Receipt #", accessor: "id" },
    { 
      header: "Student", 
      accessor: "studentId",
      render: (row: any) => row.studentId || row.student?.user?.username || "-"
    },
    { header: "Date", accessor: "createdAt", render: (row: any) => (row.createdAt ? new Date(row.createdAt).toLocaleDateString() : "-") },
    { 
      header: "Amount", 
      accessor: "amount",
      render: (row: any) => <span className="font-black text-gray-900">NPR {row.amount?.toLocaleString?.() || row.amount}</span>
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
        <Button variant="ghost" size="sm" className="text-secondary uppercase tracking-widest text-[9px] hover:underline p-0 h-auto">Print</Button>
      )
    }
  ];

  const todayCollection = payments
    .filter(p => new Date(p.createdAt).toISOString().split('T')[0] === new Date().toISOString().split('T')[0])
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);
  
  const monthlyRevenue = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Finance Center</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Manage fee collection, structure, and college accounts</p>
        </div>
        <Button className="uppercase tracking-widest text-[10px]" variant="secondary">
          <CreditCard size={14} className="mr-2" />
          Collect Fee
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Today's Collection" value={`NPR ${todayCollection.toLocaleString()}`} icon={Banknote} />
        <StatCard label="Total Revenue (Recent)" value={`NPR ${(monthlyRevenue / 1000).toFixed(1)}K`} icon={Wallet} trend="Live" />
        <StatCard label="Total Outstanding" value="NPR 2.1M" icon={History} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
           <DataTable 
             title="Recent Collections"
             columns={columns}
             data={payments}
           />
        </div>
        <Card className="lg:col-span-1">
           <div className="flex items-center justify-between mb-4">
              <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Fee Structure</h3>
              <Button size="sm" className="p-1.5 bg-[var(--background)] text-primary rounded-lg hover:bg-primary hover:text-white transition-all shadow-none">
                <Plus size={14} />
              </Button>
           </div>
           <div className="space-y-2">
              {fees.map((cat: any, i) => (
                <div key={i} className="p-3 bg-[var(--background)] border border-gray-100 rounded-lg flex items-center justify-between group hover:bg-white transition-all">
                   <div>
                     <p className="font-black text-gray-900 uppercase tracking-tighter text-[11px]">{cat.name || cat.program?.name || "Fee"}</p>
                     <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Global Category</p>
                   </div>
                   <p className="font-black text-primary text-[12px]">NPR {(cat.amount || 0).toLocaleString?.() || cat.amount || "-"}</p>
                </div>
              ))}
           </div>
        </Card>
      </div>

      {error && <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">{error}</p>}
    </div>
  );
}
