'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Share2, Send, Camera, Users, Mail, Phone, MapPin, GraduationCap } from 'lucide-react';
import { apiClient, Program } from '@/lib/api';

export default function Footer() {
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await apiClient.getPublicPrograms();
        setPrograms(data);
      } catch {
        setPrograms([]);
      }
    };
    load();
  }, []);

  return (
    <footer className="bg-primary text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -mr-48 -mt-48"></div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4 space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-white">
                <GraduationCap size={28} />
              </div>
              <span className="text-3xl font-bold tracking-tight">JCC</span>
            </Link>
            <p className="text-white/60 text-lg leading-relaxed max-w-sm">
              Janakpur Community College provides affordable, community-focused, career-oriented education.
            </p>
            <div className="flex space-x-5">
              {[Share2, Send, Camera, Users].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all group">
                  <Icon size={18} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-8 text-secondary">College</h3>
            <ul className="space-y-4">
              {['About Us', 'Our Programs', 'Admissions', 'Contact Us'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(' ', '')}`} className="text-white/70 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-secondary group-hover:w-4 transition-all"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-8 text-secondary">Programs</h3>
            <ul className="space-y-4">
              {(programs.length ? programs : []).slice(0, 6).map((program) => (
                <li key={program.id}>
                  <Link href="/courses" className="text-white/70 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-secondary group-hover:w-4 transition-all"></span>
                    {program.name}
                  </Link>
                </li>
              ))}
              {programs.length === 0 && (
                <li className="text-white/50 text-sm">Programs are managed by admin.</li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-8 text-secondary">Contact</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                  <MapPin className="text-secondary" size={20} />
                </div>
                <span className="text-white/60 leading-relaxed">Ramanand Chowk, Janakpurdham, Nepal</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                  <Phone className="text-secondary" size={20} />
                </div>
                <span className="text-white/60">+977 1234567890</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                  <Mail className="text-secondary" size={20} />
                </div>
                <span className="text-white/60">info@jcc.edu.np</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>&copy; {new Date().getFullYear()} Janakpur Community College. Built with excellence.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

