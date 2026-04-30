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
    <div className="pt-12 pb-16">
      {/* Header */}
      <section className="bg-primary text-white py-12 mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary opacity-10 rounded-full blur-3xl"></div>
        <div className="container-custom relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            About Janakpur Community College
          </motion.h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            A leading academic institution in Janakpurdham, dedicated to providing accessible, high-quality education.
          </p>
        </div>
      </section>

      <div className="container-custom">
        {/* History & Overview */}
        <div className="grid lg:grid-cols-2 gap-10 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Our History & Overview</h2>
            <div className="space-y-4 text-muted text-base leading-relaxed">
              <p>
                Established in 2022, Janakpur Community College (JCC) was founded with a clear vision: to bridge the gap between academic theory and industry practice. Located in the heart of Janakpurdham at Ramanand Chowk, we have quickly become a beacon of hope for students seeking quality education at an affordable price.
              </p>
              <p>
                As a community-based institution, we prioritize the needs of our students and the local community. Our programs in Information Technology, Agriculture, and Social Work are carefully designed to meet the growing demands of these sectors in Nepal and beyond.
              </p>
            </div>
          </motion.div>
          <div className="bg-background rounded-3xl p-6 lg:p-8 relative">
             <div className="absolute -top-4 -left-4 w-16 h-16 bg-secondary/10 rounded-2xl -z-10"></div>
             <div className="space-y-6">
                <div className="flex gap-4">
                   <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 text-secondary">
                      <CheckCircle size={20} />
                   </div>
                   <div>
                      <h4 className="font-bold text-primary text-lg mb-1">Community Focused</h4>
                      <p className="text-muted text-sm">Rooted in the local community to serve its unique educational needs.</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 text-secondary">
                      <CheckCircle size={20} />
                   </div>
                   <div>
                      <h4 className="font-bold text-primary text-lg mb-1">Modern Facilities</h4>
                      <p className="text-muted text-sm">Equipped with the latest technology and tools for hands-on learning.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card border-t-4 border-secondary p-6"
          >
            <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mb-6">
              <Eye size={24} />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
            <p className="text-muted text-base leading-relaxed">
              To provide accessible, high-quality education and become a leading academic institution that empowers students to be global citizens and innovators in their respective fields.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="card border-t-4 border-primary p-6"
          >
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
              <Target size={24} />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
            <ul className="space-y-3 text-base">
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
        <section className="bg-background rounded-[2rem] p-8 md:p-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-4xl font-bold text-primary mb-3">What Sets Us Apart</h2>
            <p className="text-muted text-base">The core pillars that define our educational philosophy.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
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
