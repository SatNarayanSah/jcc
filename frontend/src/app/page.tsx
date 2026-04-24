'use client';

import Hero from '@/components/Hero';
import CourseCard from '@/components/CourseCard';
import CTA from '@/components/CTA';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Users, Shield, Award, Lightbulb } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const courses = [
    {
      title: "BIT",
      description: "Bachelor of Information Technology provides in-depth knowledge of software development, networking, and IT management.",
      duration: "4 Years",
      href: "/courses#bit",
      icon: <BookOpen size={32} />
    },
    {
      title: "B.Sc. Agriculture",
      description: "Learn modern agricultural techniques, soil science, and sustainable farming practices to lead the agri-industry.",
      duration: "4 Years",
      href: "/courses#ag",
      icon: <Lightbulb size={32} />
    },
    {
      title: "BSW",
      description: "Bachelor of Social Work prepares students for professional careers in social service and community development.",
      duration: "3 Years",
      href: "/courses#bsw",
      icon: <Users size={32} />
    }
  ];

  const features = [
    {
      title: "Affordable Excellence",
      description: "High-quality education at costs that make sense for our community.",
      icon: <Shield className="text-secondary" />
    },
    {
      title: "Career Oriented",
      description: "Curriculum designed to meet the demands of the modern job market.",
      icon: <Award className="text-secondary" />
    },
    {
      title: "Practical Learning",
      description: "Hands-on experience through labs, field work, and projects.",
      icon: <GraduationCap className="text-secondary" />
    }
  ];

  return (
    <>
      <Hero />

      {/* About Preview Section */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-secondary font-bold tracking-widest text-sm mb-4 uppercase">About Our College</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
                Empowering Students with Practical Knowledge Since 2022
              </h3>
              <p className="text-muted text-lg mb-8 leading-relaxed">
                Janakpur Community College (JCC) is a community-based institution focused on providing affordable, quality, and career-oriented education. We believe in empowering our students with the skills needed to thrive in the real world.
              </p>
              <Link href="/about" className="btn-primary inline-block">
                Learn More About Us
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="bg-background p-8 rounded-3xl text-center flex flex-col items-center justify-center space-y-4">
                <span className="text-5xl font-bold text-primary">500+</span>
                <span className="text-muted font-medium">Students</span>
              </div>
              <div className="bg-secondary p-8 rounded-3xl text-center text-white flex flex-col items-center justify-center space-y-4 translate-y-8">
                <span className="text-5xl font-bold">15+</span>
                <span className="font-medium opacity-90">Expert Faculty</span>
              </div>
              <div className="bg-primary p-8 rounded-3xl text-center text-white flex flex-col items-center justify-center space-y-4">
                <span className="text-5xl font-bold">3+</span>
                <span className="font-medium opacity-90">Specialized Programs</span>
              </div>
              <div className="bg-background p-8 rounded-3xl text-center flex flex-col items-center justify-center space-y-4 translate-y-8 border-2 border-secondary/10">
                <span className="text-5xl font-bold text-secondary">100%</span>
                <span className="text-muted font-medium">Practical Focus</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Courses Overview */}
      <section className="py-24 bg-background">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-secondary font-bold tracking-widest text-sm mb-4 uppercase">Academic Programs</h2>
            <h3 className="text-4xl font-bold text-primary mb-6">Explore Our Specialized Courses</h3>
            <p className="text-muted text-lg">
              We offer a range of programs designed to equip you with the technical skills and theoretical knowledge required for a successful career.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CourseCard {...course} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Decorative circle */}
        <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-secondary/5 rounded-full -z-10"></div>
        
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <div className="grid sm:grid-cols-2 gap-8">
                {features.map((feature, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-8 bg-background rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-secondary group-hover:text-white transition-colors">
                      {feature.icon}
                    </div>
                    <h4 className="text-xl font-bold text-primary mb-3">{feature.title}</h4>
                    <p className="text-muted text-sm leading-relaxed">{feature.description}</p>
                  </motion.div>
                ))}
                <div className="p-8 bg-secondary rounded-2xl text-white flex flex-col justify-center">
                  <h4 className="text-2xl font-bold mb-4">Join JCC Today</h4>
                  <p className="text-white/80 text-sm mb-6">Take the first step towards a bright future.</p>
                  <Link href="/admissions" className="text-white font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">
                    Apply Now <BookOpen size={18} />
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h2 className="text-secondary font-bold tracking-widest text-sm mb-4 uppercase">Why Choose JCC?</h2>
              <h3 className="text-4xl font-bold text-primary mb-8 leading-tight">
                A Modern Approach to Traditional Excellence
              </h3>
              <p className="text-muted text-lg mb-8 leading-relaxed">
                At Janakpur Community College, we bridge the gap between education and employment. Our modern facilities, combined with experienced faculty, create an environment where students can truly excel.
              </p>
              <ul className="space-y-4 mb-8">
                {['Experienced Faculty', 'Modern Lab Facilities', 'Community-Based Learning', 'Career Guidance'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-primary font-medium">
                    <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                      <Shield size={14} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
