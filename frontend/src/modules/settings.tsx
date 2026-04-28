"use client";

import React from "react";
import { Settings, Shield, Globe, Bell, Palette, Database, Save } from "lucide-react";

export default function SettingsPage() {
  const sections = [
    { name: "Profile", icon: Globe, desc: "Name, logo, and affiliation." },
    { name: "Security", icon: Shield, desc: "Password and permissions." },
    { name: "Alerts", icon: Bell, desc: "Email and SMS gateway." },
    { name: "Aesthetics", icon: Palette, desc: "Themes and fonts." },
    { name: "Data", icon: Database, desc: "Backup and audit logs." }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">System Settings</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Configure global college settings and preferences</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20 hover:scale-105 transition-all">
          <Save size={14} />
          Save
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-1 space-y-1">
          {sections.map((section, i) => (
            <div key={i} className={`p-3 rounded-xl cursor-pointer transition-all flex items-center gap-3 ${
              i === 0 ? "bg-white shadow-md text-primary" : "text-gray-400 hover:text-gray-900 hover:bg-gray-100"
            }`}>
               <section.icon size={16} />
               <span className="font-black uppercase tracking-widest text-[10px]">{section.name}</span>
            </div>
          ))}
        </div>

        <div className="lg:col-span-3 bg-[var(--card)] p-6 rounded-xl border border-gray-100 shadow-sm space-y-8">
           <section className="space-y-6">
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
                 <div className="w-1.5 h-4 bg-secondary rounded-full"></div>
                 College Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="space-y-1">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">College Name (EN)</label>
                    <input type="text" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" defaultValue="Nepal College of Management" />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">College Name (NP)</label>
                    <input type="text" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" defaultValue="नेपाल कलेज अफ म्यानेजमेन्ट" />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Reg Number</label>
                    <input type="text" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" defaultValue="PAN-123456789" />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Affiliation</label>
                    <select className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm">
                       <option>Tribhuvan University (TU)</option>
                       <option>Pokhara University (PU)</option>
                       <option>NEB / +2</option>
                    </select>
                 </div>
              </div>
           </section>

           <section className="space-y-6">
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
                 <div className="w-1.5 h-4 bg-primary rounded-full"></div>
                 Academic Calendar (BS)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="space-y-1">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Academic Year</label>
                    <input type="text" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm" defaultValue="2081/82 BS" />
                 </div>
                 <div className="space-y-1">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Weekly Holidays</label>
                    <div className="flex flex-wrap gap-3 pt-1">
                       {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                          <label key={day} className="flex items-center gap-1.5 cursor-pointer">
                             <input type="checkbox" className="w-4 h-4 rounded text-primary focus:ring-primary/20" defaultChecked={day === "Sat"} />
                             <span className="text-[10px] font-bold text-gray-600">{day}</span>
                          </label>
                       ))}
                    </div>
                 </div>
              </div>
           </section>
        </div>
      </div>
    </div>
  );
}
