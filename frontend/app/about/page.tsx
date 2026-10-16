'use client'

import { motion } from 'framer-motion'
import CTASection from '@/components/cta-section'
import { getIcon, type IconName } from '@/lib/icon-map'
import { siteData } from '@/lib/site-data'

export default function AboutPage() {
  const { about, site, cta } = siteData

  return (
    <main className="bg-background overflow-hidden">
      <section className="relative overflow-hidden bg-primary px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(219,97,11,0.22),_transparent_28%)]" />
        <div className="relative mx-auto max-w-7xl">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.24em] text-secondary">
            About Campus
          </span>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">{about.title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76 sm:text-base">{about.subtitle}</p>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src={site.aboutImage} alt="College overview" className="h-[420px] w-full rounded-[30px] object-cover shadow-[0_18px_48px_rgba(2,77,38,0.1)]" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="section-chip">{about.journeyTitle}</span>
            <h2 className="section-title mt-3">Built around accessible education and practical student growth.</h2>
            <div className="mt-4 space-y-4">
              {about.journeyText.map((paragraph) => (
                <p key={paragraph} className="section-copy">{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {about.quickFacts.map((item) => (
                <div key={item.label} className="clean-card p-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-secondary">{item.label}</p>
                  <p className="mt-2 text-sm font-semibold text-slate-700">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <span className="section-chip">Foundation</span>
            <h2 className="section-title mt-3">Vision, mission, and values in a cleaner structure</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {about.foundation.map((item) => (
              <div key={item.title} className="clean-card p-6 text-center">
                <h3 className="text-xl font-black text-primary">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {about.values.map((item) => {
              const Icon = getIcon(item.icon as IconName)
              return (
                <div key={item.title} className="clean-card p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-black text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <span className="section-chip">Growth Timeline</span>
            <h2 className="section-title mt-3">Key milestones in our academic journey</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {about.timeline.map((item) => (
              <div key={item.year} className="clean-card p-6">
                <div className="text-sm font-bold uppercase tracking-[0.18em] text-secondary">{item.year}</div>
                <h3 className="mt-2 text-xl font-black text-primary">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {about.stats.map((item) => {
            const Icon = getIcon(item.icon as IconName)
            return (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-white/6 p-5">
                <Icon size={20} className="mb-3 text-secondary" />
                <div className="text-3xl font-black">{item.value}</div>
                <div className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-white/70">{item.label}</div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <span className="section-chip">Leadership</span>
            <h2 className="section-title mt-3">Academic leaders guiding the institution</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {about.leaders.map((leader) => (
              <div key={leader.name} className="clean-card p-6">
                <h3 className="text-xl font-black text-primary">{leader.name}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-secondary">{leader.role}</p>
                <p className="mt-4 text-sm leading-7 text-slate-600">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection {...cta.about} />
    </main>
  )
}
