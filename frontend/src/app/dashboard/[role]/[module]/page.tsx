"use client";

import React from "react";
import StudentsPage from "@/modules/students";
import AdmissionPage from "@/modules/admission";
import AcademicsPage from "@/modules/academics";
import AttendancePage from "@/modules/attendance";
import FeeAccountsPage from "@/modules/fee-accounts";
import StaffHRPage from "@/modules/staff-hr";
import LibraryPage from "@/modules/library";
import HostelPage from "@/modules/hostel";
import TransportPage from "@/modules/transport";
import NoticePage from "@/modules/notice-communication";
import InventoryPage from "@/modules/inventory";
import ReportsPage from "@/modules/reports";
import SettingsPage from "@/modules/settings";
import ExaminationsPage from "@/modules/examinations";
import { useParams } from "next/navigation";

const moduleMap: Record<string, any> = {
  "students": StudentsPage,
  "admission": AdmissionPage,
  "academics": AcademicsPage,
  "attendance": AttendancePage,
  "fee-accounts": FeeAccountsPage,
  "fee-collection": FeeAccountsPage,
  "library": LibraryPage,
  "staff-hr": StaffHRPage,
  "hostel": HostelPage,
  "transport": TransportPage,
  "notice-communication": NoticePage,
  "inventory": InventoryPage,
  "reports": ReportsPage,
  "settings": SettingsPage,
  "examinations": ExaminationsPage,
  "my-classes": AcademicsPage, 
  "marks-entry": ExaminationsPage,
  "my-schedule": AcademicsPage,
  "results": ExaminationsPage,
  "fees": FeeAccountsPage,
  "my-class-records": StudentsPage,
  "student-progress": ReportsPage,
  "remarks": NoticePage,
  "notices": NoticePage,
  "child-progress": ReportsPage,
  "contact-teacher": NoticePage,
  "rooms": HostelPage,
  "complaints": NoticePage,
  "mess": HostelPage,
  "routes": TransportPage,
  "vehicles": TransportPage,
  "drivers": StaffHRPage,
  "student-list": StudentsPage,
  "maintenance": TransportPage,
  "catalog": LibraryPage,
  "issue/return": LibraryPage,
  "members": StudentsPage,
  "fines": FeeAccountsPage,
  "ledger": FeeAccountsPage,
  "payroll": StaffHRPage,
  "invoices": FeeAccountsPage
};

export default function DynamicModulePage() {
  const params = useParams();
  const module = params.module as string;
  const role = params.role as string;

  const ModuleComponent = moduleMap[module];

  if (!ModuleComponent) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-20">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-4xl">
           🚧
        </div>
        <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Module Not Found</h2>
        <p className="text-gray-500 mt-2 font-bold uppercase tracking-widest text-[10px]">The module "{module}" is not mapped for the {role} role yet.</p>
        <button onClick={() => window.history.back()} className="mt-8 px-6 py-2 bg-primary text-white rounded-xl font-black uppercase tracking-widest text-[10px]">Go Back</button>
      </div>
    );
  }

  return <ModuleComponent />;
}
