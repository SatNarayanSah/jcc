'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { BookOpen, GraduationCap, Users, Award } from 'lucide-react';

const Scene3D = dynamic(() => import('./Scene3D'), { ssr: false });

export default function Hero() {
  const stats = [
    { label: "Our Online Course", value: "134", icon: <BookOpen className="text-secondary" /> },
    { label: "Academic Programs", value: "299", icon: <Award className="text-secondary" /> },
    { label: "Certified Students", value: "684", icon: <GraduationCap className="text-secondary" /> },
    { label: "Enrolled Students", value: "941", icon: <Users className="text-secondary" /> },
  ];

  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-white overflow-hidden">
      {/* 3D Background - subtle */}
      <Scene3D />

      <div className="container-custom relative z-10 py-20 lg:py-32">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-secondary font-bold uppercase tracking-[0.3em] text-sm mb-6 flex items-center gap-3">
              <span className="w-10 h-[2px] bg-secondary"></span>
              Welcome to JCC
            </h4>
            
            <h1 className="text-5xl md:text-8xl font-black text-primary mb-8 leading-[0.95] tracking-tighter uppercase">
              Create, Learn <br />
              <span className="text-secondary">& Grow</span> Your <br />
              Skills From Anywhere
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl leading-relaxed">
              It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
            </p>
            
            <div className="flex flex-wrap gap-6 items-center">
              <Link href="/courses" className="bg-primary text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20">
                Explore Courses
              </Link>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                  <GraduationCap size={24} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Certified by</span>
                  <span className="text-primary font-bold">Global Academy</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Overlay - Grid */}
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-2xl shadow-primary/5 flex items-center gap-6 border border-gray-50 group hover:border-secondary/20 transition-all"
            >
              <div className="w-14 h-14 bg-background rounded-xl flex items-center justify-center text-2xl group-hover:bg-secondary group-hover:text-white transition-all">
                {stat.icon}
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-primary leading-none mb-1">{stat.value}</span>
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative background circle */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[120px] -z-10"></div>
    </section>
  );
}
 