'use client'

import Link from 'next/link'
import { motion, type Variants } from 'framer-motion'
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, MapPin, Play, Star, ChevronRight } from 'lucide-react'
import CTASection from '@/components/cta-section'
import { getIcon, type IconName } from '@/lib/icon-map'
import { siteData } from '@/lib/site-data'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Home() {
  const { site, home, cta } = siteData

  return (
    <main className="bg-background text-slate-900">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden border-b border-border/70 bg-[#f4f6f1]">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[32rem] w-[32rem] rounded-full bg-secondary/6 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
            className="relative z-10"
          >
            <motion.span variants={fadeUp} className="section-chip mb-5">
              {home.heroBadge}
            </motion.span>
            <motion.h1 variants={fadeUp} className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] text-primary sm:text-5xl lg:text-[3.65rem]">
              {home.heroTitle}
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {home.heroDescription}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_22px_rgba(196,90,26,0.2)] transition hover:-translate-y-0.5 hover:bg-primary"
              >
                Apply Now <ArrowRight size={16} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/15 bg-white/80 px-6 py-3.5 text-sm font-bold text-primary transition hover:border-primary/30 hover:bg-white"
              >
                Learn More
              </Link>
            </motion.div>
            
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-x-5 gap-y-3">
              {home.heroHighlights.slice(0, 3).map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <CheckCircle2 size={15} className="shrink-0 text-secondary" />
                  {item}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative hidden lg:block lg:pl-2"
          >
            <div className="clean-card overflow-hidden rounded-[2rem] bg-white p-2.5 shadow-[0_30px_80px_rgba(21,55,42,0.16)]">
              <img 
                src="/images/update.jpeg" 
                alt="Students studying" 
                className="h-[480px] w-full rounded-[1.5rem] object-cover xl:h-[520px]"
              />
              <div className="absolute -bottom-5 -left-5 max-w-[210px] rounded-2xl border border-white/15 bg-primary px-5 py-4 text-white shadow-xl">
                <p className="text-3xl font-extrabold tracking-tight">1200+</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">Enrolled Students</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features - Minimal Gaps */}
      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {home.features.map((item, index) => {
            const Icon = getIcon(item.icon as IconName)
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="clean-card p-4 hover:border-secondary/30 transition-colors cursor-default"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <Icon size={18} />
                </div>
                <h3 className="text-sm font-black text-primary uppercase tracking-wide">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{item.text}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* About - Tighter spacing */}
      <section className="bg-slate-50/50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop" alt="Campus life" className="h-64 w-full rounded-2xl object-cover" />
              <div className="flex flex-col gap-3">
                <img src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=800&auto=format&fit=crop" alt="University building" className="h-32 w-full rounded-2xl object-cover" />
                <div className="flex-1 rounded-2xl bg-secondary p-4 text-white flex flex-col justify-center">
                  <p className="text-xl font-black">Success</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Guaranteed Path</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-chip mb-2">Why Choose Us</span>
            <h2 className="text-2xl font-black text-primary sm:text-3xl tracking-tight leading-tight">
              {home.aboutTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {home.aboutText}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              {home.aboutChecklist.map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <CheckCircle2 size={14} className="text-secondary shrink-0" />
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/about" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-secondary transition-colors">
                Read our full story <ChevronRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar - Compact */}
      <section className="bg-primary px-4 py-6 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 grid-cols-2 md:grid-cols-4">
          {home.stats.map((item, index) => {
            const Icon = getIcon(item.icon as IconName)
            return (
              <div key={item.label} className="flex flex-col items-center text-center">
                <Icon size={16} className="mb-1 text-secondary opacity-80" />
                <div className="text-xl font-black">{item.value}</div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-white/50">{item.label}</div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Courses - Clean Grid */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <span className="section-chip mb-2">Featured Courses</span>
              <h2 className="text-2xl font-black text-primary tracking-tight">Our Popular Programs</h2>
            </div>
            <Link href="/courses" className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-secondary uppercase tracking-widest">
              See All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {home.courses.map((course, index) => (
              <motion.article
                key={course.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="clean-card group overflow-hidden"
              >
                <div className="relative h-44 overflow-hidden">
                  <img src={course.image} alt={course.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-md bg-secondary px-2 py-1 text-[10px] font-bold text-white uppercase">
                    {course.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-base font-black text-primary leading-tight group-hover:text-secondary transition-colors">
                    {course.title}
                  </h3>
                  <div className="mt-3 flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    <span className="flex items-center gap-1"><Clock3 size={12} /> {course.lessons}</span>
                    <span className="flex items-center gap-1"><Star size={12} className="text-secondary" /> 4.9</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Video/CTA - Compact */}
      <section className="relative h-64 flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200&auto=format&fit=crop" 
          alt="Video background" 
          className="absolute inset-0 h-full w-full object-cover" 
        />
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 text-center px-4">
          <button className="h-14 w-14 rounded-full bg-secondary text-white flex items-center justify-center mx-auto mb-4 shadow-lg hover:scale-105 transition-transform">
            <Play size={20} fill="currentColor" />
          </button>
          <h2 className="text-xl font-black text-white sm:text-2xl">Modern Education for Modern Careers</h2>
          <p className="mt-2 text-white/70 text-xs font-bold uppercase tracking-widest">Experience practical learning at its best</p>
        </div>
      </section>

      {/* Teachers - Compact Grid */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 text-center">
            <span className="section-chip mb-2">Our Experts</span>
            <h2 className="text-2xl font-black text-primary tracking-tight">Dedicated Faculty</h2>
          </div>
          <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
            {home.teachers.map((teacher, index) => (
              <div key={teacher.name} className="text-center">
                <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-3">
                  <img src={teacher.image} alt={teacher.name} className="h-full w-full object-cover" />
                </div>
                <h3 className="text-sm font-black text-primary">{teacher.name}</h3>
                <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mt-0.5">{teacher.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events - Tighter List */}
      <section className="bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <span className="section-chip mb-2">Campus Events</span>
            <h2 className="text-2xl font-black text-primary tracking-tight">Stay Updated</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {home.events.map((event, index) => (
              <div key={event.title} className="clean-card p-4 bg-white flex gap-4 items-center">
                <div className="flex h-12 w-12 flex-col items-center justify-center rounded-xl bg-primary text-white shrink-0">
                  <span className="text-lg font-black leading-none">{event.date}</span>
                  <span className="text-[8px] font-bold uppercase tracking-widest opacity-70">{event.month}</span>
                </div>
                <div>
                  <h3 className="text-sm font-black text-primary line-clamp-1">{event.title}</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">{event.time} • {event.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Minimal Blocks */}
      <section className="bg-primary px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-[0.8fr_1.2fr] gap-8 items-center">
          <div>
            <span className="section-chip bg-white/10 text-white border-white/20 mb-3">Reviews</span>
            <h2 className="text-2xl font-black text-white sm:text-3xl leading-tight">Student Success Stories</h2>
            <p className="mt-3 text-sm text-white/70 leading-relaxed">
              We take pride in the success of our students and the positive feedback we receive daily.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {home.testimonials.slice(0, 2).map((quote, index) => (
              <div key={index} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <div className="flex gap-0.5 text-secondary mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                </div>
                <p className="text-xs leading-relaxed text-white/80 italic">"{quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

            <div className="py-10">

      {/* CTA Section - No padding handled by component */}
      <CTASection {...cta.home} />
            </div>
    </main>
  )
}
