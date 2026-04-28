"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { GraduationCap, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
  const { login } = useAuth();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    login(name, role, email);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center py-20 px-4 relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>

      <div className="max-w-xl w-full relative z-10">
        <div className="text-center mb-12">
          <Link href="/" className="inline-flex items-center gap-3 group mb-10">
            <div className="w-16 h-16 bg-primary rounded-3xl flex items-center justify-center text-white rotate-6 group-hover:rotate-0 transition-transform shadow-2xl shadow-primary/20">
              <GraduationCap size={40} />
            </div>
          </Link>
          <h1 className="text-5xl font-black text-primary uppercase tracking-tighter mb-4 leading-none">
            Join the <br /> <span className="text-secondary italic">Future</span>
          </h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Register for Nepal's premier college management system</p>
        </div>

        <div className="bg-white p-12 rounded-[3.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-gray-50">
           <div className="flex items-center justify-between mb-12">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-3 flex-1 last:flex-none">
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm transition-all ${
                     step >= s ? "bg-primary text-white" : "bg-gray-100 text-gray-400"
                   }`}>
                      {step > s ? <CheckCircle2 size={20} /> : s}
                   </div>
                   {s < 3 && <div className={`h-1 flex-1 rounded-full ${step > s ? "bg-primary" : "bg-gray-100"}`}></div>}
                </div>
              ))}
           </div>

           <form onSubmit={handleRegister} className="space-y-8">
              {step === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                   <h3 className="text-xl font-black text-primary uppercase tracking-tight text-center">I am registering as a...</h3>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {["student", "teacher", "parent", "admin"].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRole(r)}
                          className={`p-6 rounded-3xl border-2 transition-all text-center font-black uppercase tracking-widest text-xs ${
                            role === r ? "border-secondary bg-secondary/5 text-secondary" : "border-gray-100 bg-gray-50 hover:bg-white hover:border-gray-200"
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                   </div>
                   <button 
                     type="button" 
                     onClick={() => setStep(2)}
                     className="w-full py-5 bg-primary text-white rounded-[2rem] font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-primary/90 transition-all"
                   >
                     Continue <ArrowRight size={20} />
                   </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Legal Name</label>
                      <input 
                        required
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-6 bg-gray-50 border-none rounded-3xl focus:ring-2 focus:ring-secondary/20 font-bold text-primary" 
                        placeholder="e.g. Birat Anupam"
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Primary Email</label>
                      <input 
                        required
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-6 bg-gray-50 border-none rounded-3xl focus:ring-2 focus:ring-secondary/20 font-bold text-primary" 
                        placeholder="you@email.com"
                      />
                   </div>
                   <div className="flex gap-4">
                      <button 
                        type="button" 
                        onClick={() => setStep(1)}
                        className="flex-1 py-5 bg-gray-100 text-gray-500 rounded-[2rem] font-black uppercase tracking-widest text-sm"
                      >
                        Back
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setStep(3)}
                        className="flex-[2] py-5 bg-primary text-white rounded-[2rem] font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3"
                      >
                        Last Step <ArrowRight size={20} />
                      </button>
                   </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Create Password</label>
                      <input 
                        required
                        type="password" 
                        className="w-full p-6 bg-gray-50 border-none rounded-3xl focus:ring-2 focus:ring-secondary/20 font-bold text-primary" 
                        placeholder="••••••••"
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Confirm Password</label>
                      <input 
                        required
                        type="password" 
                        className="w-full p-6 bg-gray-50 border-none rounded-3xl focus:ring-2 focus:ring-secondary/20 font-bold text-primary" 
                        placeholder="••••••••"
                      />
                   </div>
                   <div className="flex gap-4">
                      <button 
                        type="button" 
                        onClick={() => setStep(2)}
                        className="flex-1 py-5 bg-gray-100 text-gray-500 rounded-[2rem] font-black uppercase tracking-widest text-sm"
                      >
                        Back
                      </button>
                      <button 
                        type="submit"
                        className="flex-[2] py-5 bg-secondary text-white rounded-[2rem] font-black uppercase tracking-widest text-sm shadow-xl shadow-secondary/30"
                      >
                        Complete Registration
                      </button>
                   </div>
                </div>
              )}
           </form>
        </div>

        <div className="mt-12 text-center">
           <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
             Already part of our college? <Link href="/login" className="text-secondary hover:underline">Sign in instead</Link>
           </p>
        </div>
      </div>
    </div>
  );
}
