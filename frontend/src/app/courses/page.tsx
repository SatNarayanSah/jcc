'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Calendar } from 'lucide-react';
import CTA from '@/components/CTA';
import { apiClient, Program } from '@/lib/api';

export default function CoursesPage() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const data = await apiClient.getPublicPrograms();
        setPrograms(data);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : 'Failed to load programs');
      }
    };
    load();
  }, []);

  return (
    <div className="pt-12">
      <section className="bg-primary text-white py-12 mb-12">
        <div className="container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Academic Programs
          </motion.h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Programs are managed by Janakpur Community College administration and loaded from live data.
          </p>
        </div>
      </section>

      <div className="container-custom pb-16">
        <div className="space-y-10">
          {programs.map((program, index) => (
            <motion.section
              key={program.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 items-start`}
            >
              <div className="lg:w-1/2">
                <div className="w-16 h-16 bg-background rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <BookOpen className="text-secondary" size={24} />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">{program.name}</h2>
                <p className="text-muted text-base leading-relaxed mb-6">
                  {program.faculty
                    ? `${program.faculty} faculty program offered by Janakpur Community College.`
                    : 'Program details are maintained by the college administration.'}
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-background p-4 rounded-xl flex items-center gap-3">
                    <Calendar className="text-secondary" size={20} />
                    <div>
                      <p className="text-xs text-muted">Duration</p>
                      <p className="font-bold text-primary text-sm">
                        {program.durationYears ? `${program.durationYears} Years` : '-'}
                      </p>
                    </div>
                  </div>
                  <div className="bg-background p-4 rounded-xl flex items-center gap-3">
                    <GraduationCap className="text-secondary" size={20} />
                    <div>
                      <p className="text-xs text-muted">System</p>
                      <p className="font-bold text-primary text-sm">{program.programType || '-'}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-white border border-gray-200 px-4 py-3 rounded-xl text-sm">
                  <span className="font-bold text-primary">Code:</span> {program.code}
                </div>
              </div>

              <div className="lg:w-1/2 w-full">
                <div className="bg-primary rounded-[2rem] p-8 text-white relative overflow-hidden h-full">
                  <h3 className="text-xl font-bold mb-4">Program Highlights</h3>
                  <ul className="space-y-3">
                    <li>Industry-relevant curriculum</li>
                    <li>Hands-on practical sessions</li>
                    <li>Experienced faculty members</li>
                    <li>Workshops and seminars</li>
                  </ul>
                </div>
              </div>
            </motion.section>
          ))}
        </div>

        {programs.length === 0 && !error && (
          <p className="text-muted text-center">No programs published yet. Admin can add programs from dashboard.</p>
        )}
        {error && <p className="text-red-600 text-center">{error}</p>}
      </div>

      <CTA />
    </div>
  );
}

