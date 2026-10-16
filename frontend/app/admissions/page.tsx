'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, Check, CheckCircle2 } from 'lucide-react'
import CTASection from '@/components/cta-section'
import { getIcon, type IconName } from '@/lib/icon-map'
import { siteData } from '@/lib/site-data'

export default function AdmissionsPage() {
  const { admissions, courses, cta } = siteData
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    program: '',
    qualification: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const nextErrors: Record<string, string> = {}
    if (!formData.fullName.trim()) nextErrors.fullName = 'Full name is required'
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) nextErrors.email = 'Valid email is required'
    if (!formData.phone.trim()) nextErrors.phone = 'Phone number is required'
    if (!formData.program) nextErrors.program = 'Please select a program'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!validateForm()) return
    await new Promise((resolve) => setTimeout(resolve, 700))
    setSubmitted(true)
    setFormData({ fullName: '', email: '', phone: '', program: '', qualification: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <main className="bg-background overflow-hidden">
      <section className="relative overflow-hidden bg-primary px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(219,97,11,0.22),_transparent_28%)]" />
        <div className="relative mx-auto max-w-7xl">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.24em] text-secondary">
            Admissions
          </span>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">{admissions.title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76 sm:text-base">{admissions.subtitle}</p>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <span className="section-chip">Admission Process</span>
            <h2 className="section-title mt-3">Follow these steps to secure your seat</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {admissions.process.map((step, index) => {
              const Icon = getIcon(step.icon as IconName)
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="clean-card p-5 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-white">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 text-lg font-black text-primary">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{step.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <span className="section-chip">Eligibility</span>
            <h2 className="section-title mt-3">Basic admission requirements</h2>
            <div className="mt-5 space-y-3">
              {admissions.eligibility.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl bg-background px-4 py-4 text-sm text-slate-700 ring-1 ring-[#db610b14]">
                  <CheckCircle2 size={17} className="mt-0.5 text-secondary" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="section-chip">Required Documents</span>
            <h2 className="section-title mt-3">Prepare these before applying</h2>
            <div className="mt-5 space-y-3">
              {admissions.documents.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl bg-background px-4 py-4 text-sm text-slate-700 ring-1 ring-[#db610b14]">
                  <CheckCircle2 size={17} className="mt-0.5 text-secondary" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <span className="section-chip">Application Form</span>
            <h2 className="section-title mt-3">Send your admission inquiry</h2>
          </div>

          <form onSubmit={handleSubmit} className="clean-card p-6 sm:p-8">
            {submitted && (
              <div className="mb-6 flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-green-800">
                <Check size={18} />
                Application submitted successfully. Our team will contact you soon.
              </div>
            )}

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold text-primary">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-foreground outline-none transition ${
                    errors.fullName ? 'border-red-400' : 'border-[#db610b20] focus:border-secondary'
                  }`}
                  placeholder="Your full name"
                />
                {errors.fullName && <p className="mt-1 flex items-center gap-1 text-sm text-red-600"><AlertCircle size={14} /> {errors.fullName}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-primary">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-foreground outline-none transition ${
                    errors.email ? 'border-red-400' : 'border-[#db610b20] focus:border-secondary'
                  }`}
                  placeholder="name@email.com"
                />
                {errors.email && <p className="mt-1 flex items-center gap-1 text-sm text-red-600"><AlertCircle size={14} /> {errors.email}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-primary">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-foreground outline-none transition ${
                    errors.phone ? 'border-red-400' : 'border-[#db610b20] focus:border-secondary'
                  }`}
                  placeholder="+977 98XXXXXXXX"
                />
                {errors.phone && <p className="mt-1 flex items-center gap-1 text-sm text-red-600"><AlertCircle size={14} /> {errors.phone}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-primary">Program *</label>
                <select
                  name="program"
                  value={formData.program}
                  onChange={handleChange}
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-foreground outline-none transition ${
                    errors.program ? 'border-red-400' : 'border-[#db610b20] focus:border-secondary'
                  }`}
                >
                  <option value="">Choose a program</option>
                  {courses.programs.map((program) => (
                    <option key={program.title} value={program.title}>
                      {program.title}
                    </option>
                  ))}
                </select>
                {errors.program && <p className="mt-1 flex items-center gap-1 text-sm text-red-600"><AlertCircle size={14} /> {errors.program}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-primary">Latest Qualification</label>
                <input
                  type="text"
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#db610b20] bg-white px-4 py-3 text-sm text-foreground outline-none transition focus:border-secondary"
                  placeholder="NEB +2, A-Levels, Diploma, etc."
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-primary">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full rounded-xl border border-[#db610b20] bg-white px-4 py-3 text-sm text-foreground outline-none transition focus:border-secondary"
                  placeholder="Share any questions or details here"
                />
              </div>
            </div>

            <button type="submit" className="mt-6 w-full rounded-xl bg-secondary px-6 py-3 text-sm font-bold text-white transition hover:bg-primary">
              Submit Application
            </button>
          </form>
        </div>
      </section>

      <CTASection {...cta.admissions} />
    </main>
  )
}
