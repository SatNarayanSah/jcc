'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { Users, FileText } from 'lucide-react';

export default function Hero() {
  const { isAuthenticated } = useAuth();
  
  return (
    <section className="relative p-5 bg-background overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -mr-64 -mt-32"></div>
      
      <div className="container-custom relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          
          {/* Left Column: Content */}
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-[1.1] tracking-tight uppercase">
                Janakpur's <span className="text-secondary">Next Gen</span> <br /> College Portal
              </h1>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium"
            >
              Experience the power of a fully automated campus. From admissions to examinations, manage everything with Nepal's most advanced CMS.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
            >
              <Link href={isAuthenticated ? "/dashboard/super-admin" : "/login"} className="group relative inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-3 rounded-xl text-base font-bold hover:bg-primary/95 transition-all shadow-lg shadow-primary/20 overflow-hidden">
                <span className="relative z-10">{isAuthenticated ? "Go to Dashboard" : "Enter Portal"}</span>
                <div className="absolute inset-0 bg-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </Link>
              
              {!isAuthenticated && (
                <Link href="/register" className="inline-flex items-center justify-center gap-2 border-2 border-primary/10 text-primary px-8 py-3 rounded-xl text-base font-bold hover:bg-primary hover:text-white transition-all">
                  Register Now
                </Link>
              )}
            </motion.div>
          </div>

          {/* Right Column: Image and Badges */}
          <div className="flex-1 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/20"
            >
              <Image 
                src="/assets/images/all-img/home-image.png" 
                alt="Janakpur Community College Campus" 
                width={500} 
                height={600}
                className="w-full h-auto object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </motion.div>

            {/* Badge 1: Active Students */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -left-4 md:-left-8 bottom-8 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-gray-100 group hover:scale-105 transition-transform"
            >
              <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                <Users size={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-primary leading-tight">7500+</h2>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Active student</span>
              </div>
            </motion.div>

            {/* Badge 2: Online Courses */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -right-4 md:-right-6 top-8 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-gray-100 group hover:scale-105 transition-transform"
            >
              <div className="w-10 h-10 bg-accent-blue/10 rounded-xl flex items-center justify-center text-accent-blue">
                <FileText size={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-primary leading-tight">4500+</h2>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Online Course</span>
              </div>
            </motion.div>

            {/* Decorative background circle */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-secondary/5 rounded-full blur-[80px]"></div>
          </div>

        </div>
      </div>
    </section>
  );
}