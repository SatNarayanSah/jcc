'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, FileText, UserCheck, Send, Download } from 'lucide-react';
import { apiClient, Program } from '@/lib/api';

export default function AdmissionsPage() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', program: '', message: '' });
  const [status, setStatus] = useState<string | null>(null);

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

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      await apiClient.submitAdmissionInquiry(form);
      setStatus('Inquiry submitted successfully.');
      setForm({ name: '', email: '', phone: '', program: '', message: '' });
    } catch (err: unknown) {
      setStatus(err instanceof Error ? err.message : 'Failed to submit inquiry.');
    }
  };

  const steps = [
    {
      title: 'Check Eligibility',
      description: 'Ensure you meet the minimum academic requirements (10+2 with at least 45%) for your chosen program.',
      icon: <ClipboardCheck size={28} />,
    },
    {
      title: 'Fill Application Form',
      description: 'Obtain the application form from the college office or download it from our website.',
      icon: <FileText size={28} />,
    },
    {
      title: 'Submit Documents',
      description: 'Submit the filled form along with academic transcripts, citizenship certificate, and photographs.',
      icon: <Send size={28} />,
    },
    {
      title: 'Interview & Entrance',
      description: 'Appear for the interview and entrance examination as scheduled by the college.',
      icon: <UserCheck size={28} />,
    },
  ];

  return (
    <div className="pt-20 pb-24">
      <section className="bg-primary text-white py-20 mb-20">
        <div className="container-custom text-center">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold mb-6">
            Admissions 2026
          </motion.h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your journey to a successful career begins here. Join a community of learners and achievers.
          </p>
        </div>
      </section>

      <div className="container-custom">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-primary mb-12">Admission Process</h2>
            <div className="space-y-12">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-8"
                >
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-16 h-16 bg-secondary text-white rounded-2xl flex items-center justify-center shadow-lg">{step.icon}</div>
                    {index < steps.length - 1 && <div className="w-1 h-full bg-gray-200 my-2"></div>}
                  </div>
                  <div className="pb-8">
                    <h3 className="text-2xl font-bold text-primary mb-3">{step.title}</h3>
                    <p className="text-muted text-lg leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="card bg-primary text-white p-8">
              <h3 className="text-2xl font-bold mb-6">Inquiry Form</h3>
              <form className="space-y-4" onSubmit={submit}>
                <div>
                  <label className="block text-sm font-medium mb-1 opacity-80">Full Name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} type="text" className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-secondary transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 opacity-80">Email Address</label>
                  <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-secondary transition-colors" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 opacity-80">Interested Course</label>
                  <select value={form.program} onChange={(e) => setForm({ ...form, program: e.target.value })} className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-secondary transition-colors appearance-none">
                    <option className="bg-primary" value="">Select a Course</option>
                    {programs.map((p) => (
                      <option key={p.id} className="bg-primary" value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 opacity-80">Message</label>
                  <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4} className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-secondary transition-colors" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" className="w-full btn-secondary py-4">Send Inquiry</button>
                {status && <p className="text-sm">{status}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

