'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CTA() {
  return (
    <section className="py-20">
      <div className="container-custom">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary rounded-3xl p-10 md:p-16 relative overflow-hidden text-center"
        >
          {/* Decorative shapes */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-secondary opacity-20 -translate-x-1/2 -translate-y-1/2 rounded-full"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary opacity-10 translate-x-1/4 translate-y-1/4 rounded-full"></div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Academic Journey?
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Join Janakpur Community College and transform your future with practical education and real-world skills.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link href="/admissions" className="btn-secondary text-lg px-10">
                Apply Now
              </Link>
              <Link href="/contact" className="bg-white text-primary px-10 py-3 rounded-lg font-bold hover:bg-opacity-90 transition-all text-lg">
                Contact Admissions
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
