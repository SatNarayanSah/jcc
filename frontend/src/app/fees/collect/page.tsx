"use client";

import React, { useState } from "react";
import PortalLayout from "@/components/PortalLayout";
import { 
  CreditCard, Search, User, Landmark, History, 
  ArrowUpRight, Printer, Share2, Wallet
} from "lucide-react";

export default function FeeCollection() {
  const [studentSearch, setStudentSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  const students = [
    { id: "STU-81001", name: "Rohan Gurung", program: "BCA", due: 45000, paid: 120000, history: [
      { date: "2081-02-10", head: "Admission Fee", amount: 60000, status: "Paid" },
      { date: "2081-04-12", head: "Exam Fee", amount: 5000, status: "Paid" }
    ]},
    { id: "STU-81005", name: "Kushal Rijal", program: "BCA", due: 12500, paid: 152500, history: [] }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find(s => s.id === studentSearch || s.name.toLowerCase().includes(studentSearch.toLowerCase()));
    setSelectedStudent(student || null);
  };

  return (
    <PortalLayout>
      <div className="p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--primary)]">Fee Collection</h1>
            <p className="text-[var(--muted)]">Manage student payments, generate receipts, and track dues.</p>
          </div>
          <div className="flex items-center space-x-2 bg-white p-1 rounded-xl border border-gray-100 shadow-sm">
             <button className="px-4 py-2 bg-[var(--secondary)] text-white rounded-lg text-sm font-bold shadow-sm">Collection</button>
             <button className="px-4 py-2 text-gray-500 hover:text-[var(--primary)] rounded-lg text-sm font-bold transition">Defaulters</button>
             <button className="px-4 py-2 text-gray-500 hover:text-[var(--primary)] rounded-lg text-sm font-bold transition">Structure</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Search and Student Info */}
           <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                 <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Search Student</h3>
                 <form onSubmit={handleSearch} className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="text" 
                      placeholder="Enter Student ID or Name..." 
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 transition"
                    />
                    <button type="submit" className="mt-4 w-full py-3 bg-[var(--primary)] text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-[var(--primary)]/20 transition active:scale-95">
                      Fetch Records
                    </button>
                 </form>
              </div>

              {selectedStudent ? (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                   <div className="flex items-center mb-6">
                      <div className="w-14 h-14 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-lg mr-4 border border-indigo-100">
                         {selectedStudent.name.charAt(0)}
                      </div>
                      <div>
                         <h4 className="font-bold text-[var(--primary)]">{selectedStudent.name}</h4>
                         <p className="text-xs font-bold text-[var(--muted)]">{selectedStudent.id} • {selectedStudent.program}</p>
                      </div>
                   </div>

                   <div className="space-y-4">
                      <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                         <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest">Total Outstanding</p>
                         <p className="text-2xl font-black text-red-600">NPR {selectedStudent.due.toLocaleString()}</p>
                      </div>
                      <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                         <p className="text-[10px] font-bold text-green-400 uppercase tracking-widest">Total Paid</p>
                         <p className="text-2xl font-black text-green-600">NPR {selectedStudent.paid.toLocaleString()}</p>
                      </div>
                   </div>
                </div>
              ) : (
                <div className="bg-indigo-900 rounded-2xl p-8 text-white text-center">
                   <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <User size={32} />
                   </div>
                   <h4 className="font-bold text-lg mb-2">No Student Selected</h4>
                   <p className="text-indigo-200 text-sm">Search and select a student to start collecting fees or viewing history.</p>
                </div>
              )}
           </div>

           {/* Payment Collection / History */}
           <div className="lg:col-span-2 space-y-6">
              {selectedStudent ? (
                <>
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                     <div className="flex items-center justify-between mb-8 border-b border-gray-50 pb-4">
                        <h3 className="text-xl font-black text-[var(--primary)]">Collect Payment</h3>
                        <div className="flex items-center text-xs font-bold text-[var(--muted)] bg-gray-50 px-3 py-1 rounded-full">
                           Ref: {Math.random().toString(36).substr(2, 9).toUpperCase()}
                        </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div>
                           <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Fee Head</label>
                           <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none">
                              <option>Tuition Fee (3rd Sem)</option>
                              <option>Examination Fee</option>
                              <option>Library Fine</option>
                              <option>Transportation Fee</option>
                           </select>
                        </div>
                        <div>
                           <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Payment Method</label>
                           <div className="flex space-x-2">
                              {["Cash", "eSewa", "Khalti", "Bank"].map(m => (
                                <button key={m} className={`flex-1 py-2 rounded-lg text-xs font-bold border transition ${
                                   m === "Cash" ? "bg-[var(--primary)] text-white border-[var(--primary)] shadow-md" : "bg-white text-gray-500 border-gray-200 hover:border-[var(--primary)] hover:text-[var(--primary)]"
                                }`}>
                                   {m}
                                </button>
                              ))}
                           </div>
                        </div>
                     </div>

                     <div className="mb-8">
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Amount to Pay (NPR)</label>
                        <div className="relative">
                           <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-gray-400">NPR</span>
                           <input 
                              type="number" 
                              className="w-full pl-16 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-[var(--secondary)] rounded-2xl text-2xl font-black text-[var(--primary)] transition outline-none"
                              placeholder="0.00"
                              defaultValue={selectedStudent.due}
                           />
                        </div>
                     </div>

                     <button className="w-full py-5 bg-[var(--secondary)] text-white rounded-2xl font-black text-lg shadow-xl hover:shadow-[var(--secondary)]/30 hover:-translate-y-1 transition active:scale-95 flex items-center justify-center">
                        <Wallet size={24} className="mr-3" /> Process Payment & Print Receipt
                     </button>
                  </div>

                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                     <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-black text-[var(--primary)]">Recent Transactions</h3>
                        <button className="text-xs font-bold text-[var(--primary)] hover:underline flex items-center">
                           <History size={14} className="mr-1" /> View Full Ledger
                        </button>
                     </div>

                     <div className="space-y-4">
                        {selectedStudent.history.length > 0 ? selectedStudent.history.map((h: any, i: number) => (
                           <div key={i} className="flex items-center p-4 bg-gray-50 rounded-xl hover:bg-white border border-transparent hover:border-gray-100 transition-all group">
                              <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-4">
                                 <ArrowUpRight size={20} />
                              </div>
                              <div className="flex-1">
                                 <p className="text-sm font-bold text-[var(--primary)]">{h.head}</p>
                                 <p className="text-[10px] text-gray-400 font-bold uppercase">{h.date}</p>
                              </div>
                              <div className="text-right mr-6">
                                 <p className="text-sm font-black text-[var(--primary)]">NPR {h.amount.toLocaleString()}</p>
                                 <span className="text-[10px] font-black text-green-600 uppercase tracking-widest">{h.status}</span>
                              </div>
                              <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition">
                                 <button className="p-2 bg-white rounded-lg shadow-sm border border-gray-100 text-gray-500 hover:text-[var(--primary)]">
                                    <Printer size={16} />
                                 </button>
                                 <button className="p-2 bg-white rounded-lg shadow-sm border border-gray-100 text-gray-500 hover:text-[var(--primary)]">
                                    <Share2 size={16} />
                                 </button>
                              </div>
                           </div>
                        )) : (
                          <div className="p-8 text-center text-gray-400 font-medium italic">No recent transactions found for this student.</div>
                        )}
                     </div>
                  </div>
                </>
              ) : (
                <div className="h-full bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-12 text-center">
                   <Landmark size={48} className="text-gray-200 mb-4" />
                   <h3 className="text-xl font-bold text-gray-400">Transaction Panel</h3>
                   <p className="text-gray-400 max-w-xs">Select a student from the left panel to view their payment status and process new transactions.</p>
                </div>
              )}
           </div>
        </div>
      </div>
    </PortalLayout>
  );
}
