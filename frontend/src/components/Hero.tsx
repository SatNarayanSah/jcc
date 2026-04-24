'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden bg-primary">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary rounded-full filter blur-[120px] opacity-20"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary rounded-full filter blur-[100px] opacity-10"></div>
      </div>

      <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-4 rounded-full bg-secondary/20 text-secondary font-bold text-sm mb-6 border border-secondary/30">
            ESTABLISHED 2022
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Empowering Your <span className="text-secondary">Future</span> at JCC
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-lg leading-relaxed">
            Quality, affordable, and career-oriented education tailored for the next generation of leaders in Janakpurdham.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/admissions" className="btn-secondary text-lg">
              Apply for 2026
            </Link>
            <Link href="/courses" className="px-6 py-3 rounded-lg border-2 border-white/20 text-white font-medium hover:bg-white/10 transition-all text-lg">
              View Programs
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:block relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white/5">
            <div className="aspect-[4/5] bg-gray-800 relative">
               {/* Placeholder for Hero Image */}
               <div className="absolute inset-0 flex items-center justify-center text-white/20 text-2xl font-bold uppercase tracking-widest text-center px-10">
                 Campus Life at Janakpur Community College
               </div>
               {/* Overlay gradient */}
               <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
            </div>
          </div>
          {/* Decorative box */}
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-secondary rounded-2xl -z-10 animate-pulse"></div>
        </motion.div>
      </div>
    </section>
  );
}
