'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Facebook, Instagram, Linkedin } from 'lucide-react'
import { siteData } from '@/lib/site-data'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(219,97,11,0.24),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(255,255,255,0.05),_transparent_26%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-3">
              <img
                src={siteData.site.logoImage}
                alt={`${siteData.site.name} logo`}
                className="h-14 w-14 rounded-2xl object-cover ring-2 ring-white/18"
              />
              <div>
                <p className="text-xl font-black">{siteData.site.name}</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-secondary">
                  {siteData.site.shortName}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/72">{siteData.site.description}</p>
            <div className="mt-5 space-y-2 text-sm text-white/75">
              <div>{siteData.site.phone}</div>
              <div>{siteData.site.email}</div>
              <div>{siteData.site.address}</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}>
            <h3 className="text-lg font-black">Quick Links</h3>
            <div className="mt-4 space-y-3">
              {siteData.navigation.map((link) => (
                <Link key={link.href} href={link.href} className="flex items-center gap-2 text-sm text-white/72 transition hover:text-secondary">
                  <ArrowRight size={14} className="text-secondary" />
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.16 }}>
            <h3 className="text-lg font-black">Student Services</h3>
            <div className="mt-4 space-y-3 text-sm text-white/72">
              <div className="flex items-center gap-2"><ArrowRight size={14} className="text-secondary" /> Scholarship Guidance</div>
              <div className="flex items-center gap-2"><ArrowRight size={14} className="text-secondary" /> Career Counseling</div>
              <div className="flex items-center gap-2"><ArrowRight size={14} className="text-secondary" /> Digital Library Access</div>
              <div className="flex items-center gap-2"><ArrowRight size={14} className="text-secondary" /> Student Activities</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.24 }}>
            <h3 className="text-lg font-black">Newsletter</h3>
            <p className="mt-4 text-sm leading-7 text-white/72">
              Get updates on admissions, classes, and campus activities.
            </p>
            <form className="mt-4 flex rounded-2xl bg-white p-1.5">
              <input
                type="email"
                placeholder="Your email"
                className="min-w-0 flex-1 bg-transparent px-3 text-sm text-primary outline-none placeholder:text-slate-400"
              />
              <button type="submit" className="rounded-xl bg-secondary px-4 py-2 text-sm font-bold text-white transition hover:bg-primary">
                Join
              </button>
            </form>
            <div className="mt-5 flex gap-3">
              {[Facebook, Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  aria-label="Social link"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/7 text-white transition hover:bg-secondary"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {siteData.site.name}. All rights reserved.</p>
          <div>{siteData.site.tagline}</div>
        </div>
      </div>
    </footer>
  )
}
