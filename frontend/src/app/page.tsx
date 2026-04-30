'use client';

import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import CourseCard from '@/components/CourseCard';
import CTA from '@/components/CTA';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Users, Shield, Award, Lightbulb, ChevronRight, ArrowRight, CheckCircle2, Wallet, Book, Home as HomeIcon, Truck } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const popularCourses = [
    {
      title: "Professional Ceramic Moulding for Beginners",
      description: "Lorem ipsum dolor sit amet consectur adipiscing elit sed eiusmod tempor.",
      duration: "12 Weeks",
      href: "/courses#1",
      category: "Data Science",
      instructor: "Kader Kaku",
      price: "$29.00"
    },
    {
      title: "Ultimate Photoshop Training: From Beginner",
      description: "Lorem ipsum dolor sit amet consectur adipiscing elit sed eiusmod tempor.",
      duration: "8 Weeks",
      href: "/courses#2",
      category: "Management",
      instructor: "Mittha Hasina",
      price: "$45.00"
    },
    {
      title: "Basic Fundamentals of Interior & Graphics Design",
      description: "Lorem ipsum dolor sit amet consectur adipiscing elit sed eiusmod tempor.",
      duration: "10 Weeks",
      href: "/courses#3",
      category: "Graphics",
      instructor: "Kutta League",
      price: "$39.00"
    }
  ];

  return (
    <>
      <Hero />

      {/* About Section */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-10 items-center">
            <div className="lg:w-1/2 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-[4/5] bg-background rounded-[2rem] overflow-hidden relative shadow-2xl border-8 border-white">
                   <div className="absolute inset-0 flex items-center justify-center text-primary/5 font-black text-6xl uppercase tracking-widest text-center px-10 -rotate-12">
                     Janakpur Community College
                   </div>
                   <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-primary/80 to-transparent text-white">
                      <p className="text-sm font-bold uppercase tracking-widest mb-2 text-secondary">Est. 2022</p>
                      <h3 className="text-3xl font-bold leading-tight uppercase tracking-tighter">Empowering Future Leaders</h3>
                   </div>
                </div>
                <div className="absolute -bottom-10 -right-10 bg-secondary p-10 rounded-[2rem] shadow-2xl text-white hidden md:block">
                  <div className="flex flex-col items-center text-center">
                    <span className="text-5xl font-black mb-2">25+</span>
                    <span className="text-xs font-bold uppercase tracking-widest opacity-80">Expert Teachers</span>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="lg:w-1/2">
              <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h4 className="text-secondary font-bold uppercase tracking-[0.3em] text-xs mb-4 flex items-center gap-3">
                  <span className="w-8 h-[2px] bg-secondary"></span>
                  Start Learning
                </h4>
                <h2 className="text-3xl md:text-4xl font-black text-primary mb-4 leading-[1.1] uppercase tracking-tighter">
                  Create, Learn & Grow <br /> Skills From <span className="text-secondary italic">Anywhere</span>
                </h2>
                <p className="text-muted-foreground text-base mb-6 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur notted adipisicing elit sed do eiusmod tempor incididunt ut labore et simply.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <div className="flex gap-3 group">
                    <div className="w-14 h-14 bg-background rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-all shadow-sm">
                      <Lightbulb size={28} className="text-secondary group-hover:text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-primary mb-1">Lifelong Learning</h4>
                      <p className="text-muted-foreground text-xs leading-relaxed">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod.</p>
                    </div>
                  </div>
                  <div className="flex gap-3 group">
                    <div className="w-14 h-14 bg-background rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-all shadow-sm">
                      <Users size={28} className="text-secondary group-hover:text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-primary mb-1">Real Community</h4>
                      <p className="text-muted-foreground text-xs leading-relaxed">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod.</p>
                    </div>
                  </div>
                </div>
                <Link href="/about" className="bg-primary text-white px-8 py-3 rounded-xl text-base font-bold hover:bg-secondary transition-all shadow-lg shadow-primary/20 inline-block">
                  Discover More
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Categories />

      {/* Popular Courses */}
      <section className="py-16 bg-background relative overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div className="max-w-2xl">
              <h4 className="text-secondary font-bold uppercase tracking-[0.3em] text-xs mb-4 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-secondary"></span>
                Popular Courses
              </h4>
              <h2 className="text-3xl md:text-4xl font-black text-primary uppercase tracking-tighter leading-none">
                Explore Our <span className="text-secondary">Best Courses</span>
              </h2>
            </div>
            <Link href="/courses" className="text-primary font-black uppercase tracking-widest text-sm hover:text-secondary transition-colors border-b-2 border-secondary pb-1">
              View All Courses
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularCourses.map((course, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <CourseCard {...course} icon={<BookOpen size={64} />} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portal Access Section */}
      <section className="py-16 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="container-custom relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h4 className="text-secondary font-bold uppercase tracking-[0.3em] text-xs mb-4">Access Portals</h4>
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter leading-none">
              One System, <span className="text-secondary">Every Role</span>
            </h2>
            <p className="text-white/60 mt-4 text-base font-medium">Select a portal to explore features tailored for each role in the Janakpur Community College Management System.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { role: "Super Admin", id: "super-admin", icon: Shield },
              { role: "Teacher", id: "teacher", icon: BookOpen },
              { role: "Student", id: "student", icon: GraduationCap },
              { role: "Accountant", id: "accountant", icon: Wallet },
              { role: "Librarian", id: "librarian", icon: Book },
              { role: "Parent", id: "parent", icon: Users },
              { role: "Hostel Warden", id: "hostel-warden", icon: HomeIcon },
              { role: "Transport", id: "transport-manager", icon: Truck }
            ].map((item, i) => (
              <Link 
                key={i} 
                href={`/dashboard/${item.id}`}
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-secondary transition-all group hover:-translate-y-2 shadow-lg"
              >
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <item.icon size={24} className="text-white" />
                </div>
                <span className="text-white font-black uppercase tracking-widest text-[10px]">{item.role}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Side-by-Side CTA */}
      <section className="py-16 bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-primary rounded-[2rem] p-8 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full -mr-32 -mt-32 blur-3xl transition-all group-hover:bg-secondary/20"></div>
               <h4 className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-3">Build Your Career</h4>
               <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter mb-4">Become an <br /> Instructor</h2>
               <p className="text-white/60 mb-6 text-sm leading-relaxed">Learn at your own pace, move between multiple courses.</p>
               <Link href="/register" className="bg-secondary text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-white hover:text-primary transition-all inline-block">
                 Apply Now
               </Link>
            </div>
            <div className="bg-white rounded-[2rem] p-8 relative overflow-hidden border border-gray-100 group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full -mr-32 -mt-32 blur-3xl transition-all group-hover:bg-secondary/10"></div>
               <h4 className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-3">Build Your Career</h4>
               <h2 className="text-2xl md:text-3xl font-black text-primary uppercase tracking-tighter mb-4">Get Free <br /> Courses</h2>
               <p className="text-muted-foreground mb-6 text-sm leading-relaxed">Learn at your own pace, move between multiple courses.</p>
               <Link href="/contact" className="bg-primary text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-secondary transition-all inline-block">
                 Contact Us
               </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
