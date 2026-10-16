'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { AlertCircle, Check, Send } from 'lucide-react'
import CTASection from '@/components/cta-section'
import { getIcon, type IconName } from '@/lib/icon-map'
import { siteData } from '@/lib/site-data'

export default function ContactPage() {
  const { contact, cta, site } = siteData
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const nextErrors: Record<string, string> = {}
    if (!formData.name.trim()) nextErrors.name = 'Name is required'
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) nextErrors.email = 'Valid email is required'
    if (!formData.subject.trim()) nextErrors.subject = 'Subject is required'
    if (!formData.message.trim()) nextErrors.message = 'Message is required'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <main className="bg-background overflow-hidden">
      <section className="relative overflow-hidden bg-primary px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(219,97,11,0.22),_transparent_28%)]" />
        <div className="relative mx-auto max-w-7xl">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.24em] text-secondary">
            Contact
          </span>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">{contact.title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76 sm:text-base">{contact.subtitle}</p>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {contact.info.map((item, index) => {
              const Icon = getIcon(item.icon as IconName)
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="clean-card p-5 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 text-lg font-black text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.details}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <span className="section-chip">Send Message</span>
            <h2 className="section-title mt-3">Reach our support and admissions team</h2>

            <form onSubmit={handleSubmit} className="mt-6 clean-card p-6">
              {submitted && (
                <div className="mb-6 flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-green-800">
                  <Check size={18} />
                  Message sent successfully. We will get back to you soon.
                </div>
              )}

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-bold text-primary">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-foreground outline-none transition ${
                      errors.name ? 'border-red-400' : 'border-[#db610b20] focus:border-secondary'
                    }`}
                    placeholder="Your name"
                  />
                  {errors.name && <p className="mt-1 flex items-center gap-1 text-sm text-red-600"><AlertCircle size={14} /> {errors.name}</p>}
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
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="mt-1 flex items-center gap-1 text-sm text-red-600"><AlertCircle size={14} /> {errors.email}</p>}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-primary">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-foreground outline-none transition ${
                      errors.subject ? 'border-red-400' : 'border-[#db610b20] focus:border-secondary'
                    }`}
                    placeholder="How can we help?"
                  />
                  {errors.subject && <p className="mt-1 flex items-center gap-1 text-sm text-red-600"><AlertCircle size={14} /> {errors.subject}</p>}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-primary">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-foreground outline-none transition ${
                      errors.message ? 'border-red-400' : 'border-[#db610b20] focus:border-secondary'
                    }`}
                    placeholder="Type your message"
                  />
                  {errors.message && <p className="mt-1 flex items-center gap-1 text-sm text-red-600"><AlertCircle size={14} /> {errors.message}</p>}
                </div>
              </div>

              <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-secondary px-6 py-3 text-sm font-bold text-white transition hover:bg-primary">
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>

          <div>
            <span className="section-chip">Campus Info</span>
            <h2 className="section-title mt-3">A cleaner contact panel with quick access links</h2>
            <div className="mt-6 clean-card overflow-hidden">
              <img src={site.logoImage} alt="Student brand image" className="h-72 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-black text-primary">{site.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {site.address} <br />
                  {site.phone} <br />
                  {site.email}
                </p>
                <div className="mt-5 space-y-3">
                  {contact.quickLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="block rounded-2xl bg-background px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-[#db610b14] transition hover:text-secondary">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection {...cta.contact} />
    </main>
  )
}
