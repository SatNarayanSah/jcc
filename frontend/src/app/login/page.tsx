"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { GraduationCap, Shield, User, BookOpen, Users, Wallet, Home, Truck, Briefcase } from "lucide-react";
import Link from "next/link";

const roles = [
  { id: "super-admin", name: "Super Admin", icon: Shield, color: "bg-red-500" },
  { id: "admin", name: "Administrator", icon: Shield, color: "bg-orange-500" },
  { id: "teacher", name: "Teacher", icon: BookOpen, color: "bg-blue-500" },
  { id: "student", name: "Student", icon: GraduationCap, color: "bg-green-500" },
  { id: "parent", name: "Parent", icon: Users, color: "bg-purple-500" },
  { id: "accountant", name: "Accountant", icon: Wallet, color: "bg-emerald-500" },
  { id: "librarian", name: "Librarian", icon: BookOpen, color: "bg-cyan-500" },
  { id: "hostel-warden", name: "Hostel Warden", icon: Home, color: "bg-pink-500" },
  { id: "transport-manager", name: "Transport Manager", icon: Truck, color: "bg-indigo-500" },
  { id: "hr", name: "HR Manager", icon: Briefcase, color: "bg-slate-500" }
];

export default function LoginPage() {
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState(roles[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(name || `Demo ${selectedRole.name}`, selectedRole.id, email || `${selectedRole.id}@jcc.edu.np`);
  };

  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col items-center justify-center py-10 px-4">
      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8 items-center">
        <div>
           <Link href="/" className="flex items-center gap-2 group mb-8">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white rotate-3 group-hover:rotate-0 transition-transform shadow-lg shadow-primary/20">
                <GraduationCap size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-primary tracking-tighter leading-none uppercase">JCC</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-bold">Community College</span>
              </div>
            </Link>
            
            <h1 className="text-3xl font-black text-primary uppercase tracking-tighter mb-4 leading-tight">
              Access Your <br /> <span className="text-secondary">Dashboard</span>
            </h1>
            <p className="text-gray-400 font-bold mb-8 uppercase tracking-widest text-[9px]">
              The most advanced college management system in Nepal.
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
               {roles.map((role) => (
                 <button
                    key={role.id}
                    onClick={() => setSelectedRole(role)}
                    className={`p-3 rounded-xl border transition-all flex flex-col items-center text-center gap-2 ${
                      selectedRole.id === role.id 
                        ? "border-secondary bg-[var(--card)] shadow-md shadow-secondary/10 scale-[1.02]" 
                        : "border-gray-200 bg-gray-100 hover:bg-white"
                    }`}
                 >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white ${role.color} shadow-sm`}>
                       <role.icon size={16} />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-wider leading-none">{role.name}</span>
                 </button>
               ))}
            </div>
        </div>

        <div className="bg-[var(--card)] p-8 rounded-[2rem] shadow-xl border border-gray-100">
           <div className="mb-8 text-center">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg ${selectedRole.color}`}>
                 <selectedRole.icon size={28} />
              </div>
              <h2 className="text-lg font-black text-primary uppercase tracking-tight">Login as {selectedRole.name}</h2>
              <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">Mock authentication for demo</p>
           </div>

           <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                 <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                 <input 
                   type="text" 
                   value={name}
                   onChange={(e) => setName(e.target.value)}
                   className="w-full px-4 py-3 bg-[var(--background)] border-none rounded-xl focus:ring-1 focus:ring-secondary/20 font-bold text-primary text-sm" 
                   placeholder={`e.g. ${selectedRole.name} User`}
                 />
              </div>
              <div className="space-y-1.5">
                 <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                 <input 
                   type="email" 
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   className="w-full px-4 py-3 bg-[var(--background)] border-none rounded-xl focus:ring-1 focus:ring-secondary/20 font-bold text-primary text-sm" 
                   placeholder={`${selectedRole.id}@jcc.edu.np`}
                 />
              </div>
              <div className="space-y-1.5">
                 <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Password</label>
                 <input 
                   type="password" 
                   className="w-full px-4 py-3 bg-[var(--background)] border-none rounded-xl focus:ring-1 focus:ring-secondary/20 font-bold text-primary text-sm" 
                   placeholder="••••••••"
                   defaultValue="password"
                 />
              </div>
              
              <button 
                type="submit"
                className="w-full py-4 bg-secondary text-white rounded-xl font-black uppercase tracking-widest text-xs shadow-lg shadow-secondary/20 hover:scale-[1.01] transition-all mt-4"
              >
                Enter Dashboard
              </button>
           </form>

           <div className="mt-8 text-center">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Need an account? <Link href="/register" className="text-secondary hover:underline">Register now</Link>
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
