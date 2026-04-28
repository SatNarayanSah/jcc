"use client";

import React, { useState } from "react";
import PortalLayout from "@/components/PortalLayout";
import { 
  Filter, Download, Plus, Search, MoreVertical, 
  CheckCircle, XCircle, Clock, Eye 
} from "lucide-react";

const mockApplications = [
  { id: "APP-81001", name: "Suman Thapa", program: "BCA", gpa: "3.8", status: "Verified", date: "2081-04-12" },
  { id: "APP-81002", name: "Aarav Sharma", program: "BBS", gpa: "3.2", status: "Pending", date: "2081-04-13" },
  { id: "APP-81003", name: "Priya Rai", program: "BSc CSIT", gpa: "3.9", status: "Approved", date: "2081-04-14" },
  { id: "APP-81004", name: "Bibek Gurung", program: "BHM", gpa: "2.8", status: "Rejected", date: "2081-04-14" },
  { id: "APP-81005", name: "Deepa Mahat", program: "BCA", gpa: "3.5", status: "Pending", date: "2081-04-15" },
];

export default function AdmissionProcessing() {
  const [filter, setFilter] = useState("All");

  const filteredApps = filter === "All" 
    ? mockApplications 
    : mockApplications.filter(app => app.status === filter);

  return (
    <PortalLayout>
      <div className="p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--primary)]">Admission Processing</h1>
            <p className="text-[var(--muted)]">Review and manage student applications for Academic Year 2081-82</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center px-4 py-2 border border-gray-200 bg-white rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50 transition">
              <Download size={16} className="mr-2" /> Export CSV
            </button>
            <button className="flex items-center px-6 py-2 bg-[var(--secondary)] text-white rounded-lg text-sm font-bold shadow-lg hover:shadow-[var(--secondary)]/20 active:scale-95 transition">
              <Plus size={16} className="mr-2" /> New Application
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
            {["All", "Pending", "Verified", "Approved", "Rejected"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${
                  filter === f 
                  ? "bg-[var(--primary)] text-white" 
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            <input 
              type="text" 
              placeholder="Search by ID or Name..." 
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[var(--primary)]"
            />
          </div>
        </div>

        {/* Applications Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-[var(--muted)] uppercase tracking-wider">Application ID</th>
                <th className="px-6 py-4 text-xs font-bold text-[var(--muted)] uppercase tracking-wider">Student Name</th>
                <th className="px-6 py-4 text-xs font-bold text-[var(--muted)] uppercase tracking-wider">Program</th>
                <th className="px-6 py-4 text-xs font-bold text-[var(--muted)] uppercase tracking-wider text-center">GPA</th>
                <th className="px-6 py-4 text-xs font-bold text-[var(--muted)] uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-[var(--muted)] uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-[var(--muted)] uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredApps.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50 transition group">
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-[var(--primary)]">{app.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs mr-3">
                        {app.name.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-gray-700">{app.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-gray-600">{app.program}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-sm font-bold text-[var(--primary)]">{app.gpa}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-medium text-gray-500">{app.date}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                      app.status === "Approved" ? "bg-green-100 text-green-700" :
                      app.status === "Verified" ? "bg-blue-100 text-blue-700" :
                      app.status === "Rejected" ? "bg-red-100 text-red-700" :
                      "bg-yellow-100 text-yellow-700"
                    }`}>
                      {app.status === "Approved" && <CheckCircle size={10} className="mr-1" />}
                      {app.status === "Rejected" && <XCircle size={10} className="mr-1" />}
                      {app.status === "Pending" && <Clock size={10} className="mr-1" />}
                      {app.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition">
                      <button className="p-1.5 hover:bg-indigo-50 text-indigo-600 rounded-md transition" title="View Details">
                        <Eye size={16} />
                      </button>
                      <button className="p-1.5 hover:bg-gray-100 text-gray-500 rounded-md transition">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredApps.length === 0 && (
            <div className="p-12 text-center">
              <p className="text-gray-400 font-medium italic">No applications found for this filter.</p>
            </div>
          )}

          <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs text-gray-500 font-medium">Showing {filteredApps.length} of {mockApplications.length} applications</span>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-bold text-gray-400 cursor-not-allowed">Previous</button>
              <button className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-bold text-gray-600 hover:bg-gray-50 transition">Next</button>
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
