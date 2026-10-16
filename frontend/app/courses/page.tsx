'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import CTASection from '@/components/cta-section'
import { getIcon, type IconName } from '@/lib/icon-map'
import { siteData } from '@/lib/site-data'

export default function CoursesPage() {
  const { courses, cta } = siteData

  return (
    <main className="bg-background overflow-hidden">
      <section className="relative overflow-hidden bg-primary px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(219,97,11,0.22),_transparent_28%)]" />
        <div className="relative mx-auto max-w-7xl">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.24em] text-secondary">
            Programs
          </span>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">{courses.title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76 sm:text-base">{courses.subtitle}</p>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 md:grid-cols-3">
            {courses.programs.map((program, index) => {
              const Icon = getIcon(program.icon as IconName)
              return (
                <motion.article
                  key={program.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="clean-card p-6"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-black text-primary">{program.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{program.description}</p>
                  <div className="mt-4 flex gap-6 border-t border-[#db610b14] pt-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">Duration</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">{program.duration}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">Level</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">{program.level}</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    {program.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle2 size={16} className="mt-0.5 text-secondary" />
                        {highlight}
                      </div>
                    ))}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <span className="section-chip">Learning Outcomes</span>
            <h2 className="section-title mt-3">What students build through these programs</h2>
            <div className="mt-5 space-y-3">
              {courses.learningOutcomes.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl bg-background px-4 py-4 text-sm text-slate-700 ring-1 ring-[#db610b14]">
                  <CheckCircle2 size={17} className="mt-0.5 text-secondary" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="section-chip">Program Features</span>
            <h2 className="section-title mt-3">A more focused student experience</h2>
            <div className="mt-5 space-y-3">
              {courses.features.map((feature) => (
                <div key={feature.label} className="clean-card p-5">
                  <h3 className="text-base font-black text-primary">{feature.label}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <span className="section-chip">Admission Flow</span>
            <h2 className="section-title mt-3">Simple steps to start your program</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {courses.admissionSteps.map((step) => (
              <div key={step.step} className="clean-card p-5 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-lg font-black text-white">
                  {step.step}
                </div>
                <h3 className="mt-4 text-lg font-black text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection {...cta.courses} />
    </main>
  )
}
