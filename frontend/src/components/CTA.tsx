'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CTA() {
  return (
    <section className="py-32">
      <div className="container-custom">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-primary rounded-[3rem] p-12 md:p-24 relative overflow-hidden text-center"
        >
          {/* Animated decorative background */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] -mr-64 -mt-64 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[80px] -ml-32 -mb-32"></div>

          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="heading-lg text-white mb-8">
              Start Your <span className="text-secondary italic font-serif">Academic Journey</span> Today
            </h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed">
              Become part of a vibrant community dedicated to excellence, innovation, 
              and practical learning. Your future in BIT, Agriculture, or Social Work starts here.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link href="/admissions" className="btn-primary text-lg">
                Apply for Admission
              </Link>
              <Link href="/contact" className="px-10 py-4 rounded-full border-2 border-white/20 text-white font-bold hover:bg-white/10 transition-all text-lg backdrop-blur-sm">
                Speak with an Advisor
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
