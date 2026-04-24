'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Rocket, CheckCircle } from 'lucide-react';

export default function AboutPage() {
  const values = [
    "Practical and technical learning approach",
    "Affordable education for all",
    "Career-oriented curriculum",
    "Community development focus",
    "Experienced and dedicated faculty",
    "Modern infrastructure and labs"
  ];

  return (
    <div className="pt-20 pb-24">
      {/* Header */}
      <section className="bg-primary text-white py-20 mb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary opacity-10 rounded-full blur-3xl"></div>
        <div className="container-custom relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            About Janakpur Community College
          </motion.h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A leading academic institution in Janakpurdham, dedicated to providing accessible, high-quality education.
          </p>
        </div>
      </section>

      <div className="container-custom">
        {/* History & Overview */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-primary mb-6">Our History & Overview</h2>
            <div className="space-y-6 text-muted text-lg leading-relaxed">
              <p>
                Established in 2022, Janakpur Community College (JCC) was founded with a clear vision: to bridge the gap between academic theory and industry practice. Located in the heart of Janakpurdham at Ramanand Chowk, we have quickly become a beacon of hope for students seeking quality education at an affordable price.
              </p>
              <p>
                As a community-based institution, we prioritize the needs of our students and the local community. Our programs in Information Technology, Agriculture, and Social Work are carefully designed to meet the growing demands of these sectors in Nepal and beyond.
              </p>
            </div>
          </motion.div>
          <div className="bg-background rounded-3xl p-8 lg:p-12 relative">
             <div className="absolute -top-4 -left-4 w-24 h-24 bg-secondary/10 rounded-2xl -z-10"></div>
             <div className="space-y-8">
                <div className="flex gap-4">
                   <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 text-secondary">
                      <CheckCircle />
                   </div>
                   <div>
                      <h4 className="font-bold text-primary text-xl mb-2">Community Focused</h4>
                      <p className="text-muted">Rooted in the local community to serve its unique educational needs.</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 text-secondary">
                      <CheckCircle />
                   </div>
                   <div>
                      <h4 className="font-bold text-primary text-xl mb-2">Modern Facilities</h4>
                      <p className="text-muted">Equipped with the latest technology and tools for hands-on learning.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card border-t-4 border-secondary"
          >
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mb-8">
              <Eye size={32} />
            </div>
            <h3 className="text-3xl font-bold text-primary mb-6">Our Vision</h3>
            <p className="text-muted text-lg leading-relaxed">
              To provide accessible, high-quality education and become a leading academic institution that empowers students to be global citizens and innovators in their respective fields.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="card border-t-4 border-primary"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8">
              <Target size={32} />
            </div>
            <h3 className="text-3xl font-bold text-primary mb-6">Our Mission</h3>
            <ul className="space-y-4">
              {[
                "Deliver practical and technical education",
                "Empower students with real-world skills",
                "Support community development through education"
              ].map((m, i) => (
                <li key={i} className="flex gap-3 text-muted">
                  <Rocket className="shrink-0 text-secondary mt-1" size={18} />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Values Section */}
        <section className="bg-background rounded-[3rem] p-10 md:p-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">What Sets Us Apart</h2>
            <p className="text-muted text-lg">The core pillars that define our educational philosophy.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm"
              >
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white shrink-0">
                  <CheckCircle size={20} />
                </div>
                <span className="font-bold text-primary">{value}</span>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
