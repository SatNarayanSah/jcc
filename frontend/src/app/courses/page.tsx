'use client';

import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Briefcase, Clock, Calendar } from 'lucide-react';
import CTA from '@/components/CTA';

export default function CoursesPage() {
  const courses = [
    {
      id: "bit",
      title: "Bachelor of Information Technology (BIT)",
      description: "Our BIT program is designed to produce highly skilled IT professionals who can meet the challenges of the rapidly evolving technology landscape. The curriculum covers software development, network administration, database management, and cybersecurity.",
      duration: "4 Years",
      career: ["Software Developer", "Network Administrator", "System Analyst", "IT Consultant", "Database Manager"],
      eligibility: "10+2 (Science or Management with Mathematics) or equivalent with minimum 45% marks.",
      icon: <BookOpen className="text-secondary" size={32} />
    },
    {
      id: "ag",
      title: "B.Sc. Agriculture",
      description: "The B.Sc. Agriculture program provides students with a comprehensive understanding of agricultural sciences, including crop production, soil health, pest management, and agribusiness. We emphasize sustainable practices and modern farming techniques.",
      duration: "4 Years",
      career: ["Agricultural Officer", "Farm Manager", "Research Scientist", "Agribusiness Consultant", "Soil Conservationist"],
      eligibility: "10+2 (Science) or equivalent with Biology and minimum 45% marks.",
      icon: <Clock className="text-secondary" size={32} />
    },
    {
      id: "bsw",
      title: "Bachelor of Social Work (BSW)",
      description: "The BSW program aims to prepare students for professional careers in social work and community development. Students learn about social justice, human rights, and practical intervention strategies to help individuals and communities.",
      duration: "3 Years",
      career: ["Social Worker", "NGO/INGO Officer", "Community Organizer", "Human Rights Activist", "Counselor"],
      eligibility: "10+2 or equivalent in any stream with minimum 45% marks.",
      icon: <GraduationCap className="text-secondary" size={32} />
    }
  ];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-primary text-white py-20 mb-20">
        <div className="container-custom text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Academic Programs
          </motion.h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose a program that aligns with your passions and career aspirations.
          </p>
        </div>
      </section>

      <div className="container-custom pb-24">
        <div className="space-y-32">
          {courses.map((course, index) => (
            <motion.section 
              key={course.id}
              id={course.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-start`}
            >
              <div className="lg:w-1/2">
                <div className="w-20 h-20 bg-background rounded-3xl flex items-center justify-center mb-8 shadow-sm">
                  {course.icon}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">{course.title}</h2>
                <p className="text-muted text-lg leading-relaxed mb-8">
                  {course.description}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                  <div className="bg-background p-6 rounded-2xl flex items-center gap-4">
                    <Calendar className="text-secondary" />
                    <div>
                      <p className="text-sm text-muted">Duration</p>
                      <p className="font-bold text-primary">{course.duration}</p>
                    </div>
                  </div>
                  <div className="bg-background p-6 rounded-2xl flex items-center gap-4">
                    <GraduationCap className="text-secondary" />
                    <div>
                      <p className="text-sm text-muted">Eligibility</p>
                      <p className="font-bold text-primary">10+2 Required</p>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                   <h4 className="font-bold text-primary text-xl mb-4 flex items-center gap-2">
                      <Briefcase className="text-secondary" size={20} /> Career Opportunities
                   </h4>
                   <div className="flex flex-wrap gap-2">
                      {course.career.map((job) => (
                        <span key={job} className="bg-white border border-gray-200 px-4 py-2 rounded-full text-sm font-medium text-muted">
                           {job}
                        </span>
                      ))}
                   </div>
                </div>
              </div>

              <div className="lg:w-1/2 w-full">
                 <div className="bg-primary rounded-[2.5rem] p-10 text-white relative overflow-hidden h-full">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-secondary opacity-20 -translate-y-1/2 translate-x-1/2 rounded-full"></div>
                    <h3 className="text-2xl font-bold mb-6">Program Highlights</h3>
                    <ul className="space-y-6">
                       {[
                         "Industry-relevant curriculum",
                         "Hands-on practical sessions",
                         "Experienced faculty members",
                         "Internship opportunities",
                         "Modern lab and library facilities",
                         "Workshops and seminars"
                       ].map((item, i) => (
                         <li key={i} className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-1">
                               <span className="text-xs font-bold text-white">✓</span>
                            </div>
                            <span className="text-white/90">{item}</span>
                         </li>
                       ))}
                    </ul>
                    <div className="mt-12 bg-white/10 p-6 rounded-2xl">
                       <p className="text-sm text-white/70 mb-2 uppercase tracking-wider font-bold">Admission Info</p>
                       <p className="text-white font-medium">{course.eligibility}</p>
                    </div>
                 </div>
              </div>
            </motion.section>
          ))}
        </div>
      </div>

      <CTA />
    </div>
  );
}
