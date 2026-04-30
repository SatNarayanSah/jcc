'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CTA() {
  return (
    <section className="py-16">
      <div className="container-custom">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-primary rounded-[2rem] p-8 md:p-16 relative overflow-hidden text-center"
        >
          {/* Animated decorative background */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] -mr-64 -mt-64 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[80px] -ml-32 -mb-32"></div>

          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="heading-md text-white mb-6">
              Start Your <span className="text-secondary italic font-serif">Academic Journey</span> Today
            </h2>
            <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              Become part of a vibrant community dedicated to excellence, innovation, 
              and practical learning. Explore current programs and join Janakpur Community College.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/admissions" className="btn-primary text-base">
                Apply for Admission
              </Link>
              <Link href="/contact" className="px-8 py-3 rounded-full border-2 border-white/20 text-white font-bold hover:bg-white/10 transition-all text-base backdrop-blur-sm">
                Speak with an Advisor
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
