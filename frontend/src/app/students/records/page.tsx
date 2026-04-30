"use client";

import React, { useState } from "react";
import PortalLayout from "@/components/PortalLayout";
import { 
  Users, UserCheck, Calendar, Filter, Download, 
  Search, MoreHorizontal, Mail, Phone, MapPin,
  GraduationCap, CalendarDays, Award, Book
} from "lucide-react";

const mockStudents = [
  { id: "STU-81001", name: "Rohan Gurung", program: "BCA", semester: "3rd", roll: "24", status: "Active", phone: "9841234567" },
  { id: "STU-81002", name: "Anjali Kc", program: "BBS", semester: "1st", roll: "05", status: "Active", phone: "9801234568" },
  { id: "STU-81003", name: "Nischal Pandey", program: "BSc CSIT", semester: "5th", roll: "12", status: "Inactive", phone: "9812345679" },
  { id: "STU-81004", name: "Sita Kumari", program: "BHM", semester: "1st", roll: "45", status: "Active", phone: "9851234560" },
  { id: "STU-81005", name: "Kushal Rijal", program: "BCA", semester: "3rd", roll: "18", status: "Active", phone: "9841000001" },
];

export default function StudentRecords() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = mockStudents.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <PortalLayout>
      <div className="p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--primary)]">Student Records</h1>
            <p className="text-[var(--muted)]">Manage and view detailed profiles of all enrolled students</p>
          </div>
          <div className="flex items-center space-x-3">
             <div className="flex -space-x-2 mr-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <div className="w-full h-full bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-600">S{i}</div>
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-white bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">+84</div>
             </div>
            <button className="px-6 py-2 bg-[var(--primary)] text-white rounded-lg text-sm font-bold shadow-lg hover:shadow-[var(--primary)]/20 active:scale-95 transition">
              Bulk Promotion
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
           {[
             { label: "Total Students", value: "1,240", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
             { label: "Active", value: "1,180", icon: UserCheck, color: "text-green-600", bg: "bg-green-50" },
             { label: "New Admission", value: "45", icon: Award, color: "text-purple-600", bg: "bg-purple-50" },
             { label: "Graduated", value: "320", icon: GraduationCap, color: "text-orange-600", bg: "bg-orange-50" },
           ].map((stat, i) => (
             <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center">
                <div className={`p-3 rounded-lg ${stat.bg} ${stat.color} mr-4`}>
                   <stat.icon size={20} />
                </div>
                <div>
                   <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
                   <p className="text-xl font-black text-[var(--primary)]">{stat.value}</p>
                </div>
             </div>
           ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
           <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search by name, ID, or phone..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 transition shadow-sm"
              />
           </div>
           <div className="flex items-center space-x-2 w-full md:w-auto">
              <button className="flex-1 md:flex-none flex items-center justify-center px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition">
                <Filter size={16} className="mr-2" /> Filter
              </button>
              <button className="flex-1 md:flex-none flex items-center justify-center px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition">
                <Download size={16} className="mr-2" /> Export
              </button>
           </div>
        </div>

        {/* Students List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {filteredStudents.map((student) => (
             <div key={student.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 relative overflow-hidden group">
                {/* Status Badge */}
                <div className={`absolute top-4 right-4 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                   student.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                }`}>
                   {student.status}
                </div>

                <div className="flex items-start mb-6">
                   <div className="w-16 h-16 rounded-2xl bg-[var(--background)] flex items-center justify-center text-[var(--primary)] font-black text-xl border border-gray-100 shadow-inner">
                      {student.name.split(" ").map(n => n[0]).join("")}
                   </div>
                   <div className="ml-4">
                      <h3 className="text-lg font-bold text-[var(--primary)] group-hover:text-[var(--secondary)] transition-colors">{student.name}</h3>
                      <p className="text-sm font-bold text-[var(--muted)]">{student.id}</p>
                   </div>
                </div>

                <div className="space-y-3 mb-6">
                   <div className="flex items-center text-sm text-gray-600 font-medium">
                      <Book size={14} className="mr-2 text-gray-400" />
                      <span>{student.program} — {student.semester} Sem</span>
                   </div>
                   <div className="flex items-center text-sm text-gray-600 font-medium">
                      <CalendarDays size={14} className="mr-2 text-gray-400" />
                      <span>Roll No: {student.roll}</span>
                   </div>
                   <div className="flex items-center text-sm text-gray-600 font-medium">
                      <Phone size={14} className="mr-2 text-gray-400" />
                      <span>{student.phone}</span>
                   </div>
                </div>

                <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                   <button className="text-xs font-bold text-[var(--primary)] hover:underline">View Profile</button>
                   <div className="flex items-center space-x-2">
                      <button className="p-2 hover:bg-gray-50 rounded-lg transition text-gray-400">
                         <Mail size={16} />
                      </button>
                      <button className="p-2 hover:bg-gray-50 rounded-lg transition text-gray-400">
                         <MoreHorizontal size={16} />
                      </button>
                   </div>
                </div>
             </div>
           ))}
        </div>

        {filteredStudents.length === 0 && (
           <div className="py-20 text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Search size={32} className="text-gray-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-700">No students found</h3>
              <p className="text-gray-400">Try adjusting your search or filters.</p>
           </div>
        )}
      </div>
    </PortalLayout>
  );
}
