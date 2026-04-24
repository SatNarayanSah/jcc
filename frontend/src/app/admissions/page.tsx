'use client';

import { motion } from 'framer-motion';
import { ClipboardCheck, FileText, UserCheck, Send, Download } from 'lucide-react';

export default function AdmissionsPage() {
  const steps = [
    {
      title: "Check Eligibility",
      description: "Ensure you meet the minimum academic requirements (10+2 with at least 45%) for your chosen program.",
      icon: <ClipboardCheck size={28} />
    },
    {
      title: "Fill Application Form",
      description: "Obtain the application form from the college office or download it from our website.",
      icon: <FileText size={28} />
    },
    {
      title: "Submit Documents",
      description: "Submit the filled form along with academic transcripts, citizenship certificate, and photographs.",
      icon: <Send size={28} />
    },
    {
      title: "Interview & Entrance",
      description: "Appear for the interview and entrance examination as scheduled by the college.",
      icon: <UserCheck size={28} />
    }
  ];

  return (
    <div className="pt-20 pb-24">
      {/* Header */}
      <section className="bg-primary text-white py-20 mb-20">
        <div className="container-custom text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Admissions 2026
          </motion.h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your journey to a successful career begins here. Join a community of learners and achievers.
          </p>
        </div>
      </section>

      <div className="container-custom">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left: Process */}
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
                    <div className="w-16 h-16 bg-secondary text-white rounded-2xl flex items-center justify-center shadow-lg">
                      {step.icon}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="w-1 h-full bg-gray-200 my-2"></div>
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className="text-2xl font-bold text-primary mb-3">{step.title}</h3>
                    <p className="text-muted text-lg leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 p-8 bg-background rounded-3xl border-2 border-dashed border-primary/20 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                 <h4 className="text-2xl font-bold text-primary mb-2">Download Prospectus</h4>
                 <p className="text-muted">Get all details about our college and programs.</p>
              </div>
              <button className="btn-primary flex items-center gap-2">
                 <Download size={20} /> Download PDF
              </button>
            </div>
          </div>

          {/* Right: Sidebar / Form */}
          <div className="space-y-8">
            <div className="card bg-primary text-white p-8">
              <h3 className="text-2xl font-bold mb-6">Inquiry Form</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1 opacity-80">Full Name</label>
                  <input type="text" className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-secondary transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 opacity-80">Email Address</label>
                  <input type="email" className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-secondary transition-colors" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 opacity-80">Interested Course</label>
                  <select className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-secondary transition-colors appearance-none">
                    <option className="bg-primary">Select a Course</option>
                    <option className="bg-primary">BIT</option>
                    <option className="bg-primary">B.Sc. Agriculture</option>
                    <option className="bg-primary">BSW</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 opacity-80">Message</label>
                  <textarea rows={4} className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-secondary transition-colors" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" className="w-full btn-secondary py-4">
                  Send Inquiry
                </button>
              </form>
            </div>

            <div className="card bg-secondary/10 border border-secondary/20 p-8">
               <h4 className="font-bold text-primary text-xl mb-4">Need Help?</h4>
               <p className="text-muted text-sm mb-6">Our admission counselors are here to help you through the process.</p>
               <div className="space-y-4">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white">
                        <Send size={14} />
                     </div>
                     <span className="font-medium text-primary">+977 1234567890</span>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white">
                        <Send size={14} />
                     </div>
                     <span className="font-medium text-primary">admissions@jcc.edu.np</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
