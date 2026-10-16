'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { siteData } from '@/lib/site-data'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-primary text-white lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-[13px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-5 text-white/80">
            <span>{siteData.site.phone}</span>
            <span>{siteData.site.email}</span>
            <span>{siteData.site.address}</span>
          </div>
          <div className="text-white/70">{siteData.site.officeHours}</div>
        </div>
      </div>

      <nav
        className={`border-b border-white/10 transition-all duration-300 ${
          scrolled ? 'bg-primary shadow-[0_12px_36px_rgba(16,43,32,0.2)]' : 'bg-primary/96 backdrop-blur-xl'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <img
              src={siteData.site.logoImage}
              alt={`${siteData.site.name} logo`}
              className="block h-11 w-11 shrink-0 object-contain"
            />
            <div className="flex min-h-11 flex-col justify-center">
              <p className="text-lg font-extrabold leading-tight tracking-tight text-white sm:text-xl">{siteData.site.name}</p>
              <p className="mt-0.5 text-[10px] font-semibold uppercase leading-tight tracking-[0.22em] text-secondary-light">
                {siteData.site.shortName}
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {siteData.navigation.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/admissions"
              className="rounded-xl bg-secondary px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-white hover:text-primary"
            >
              Apply Now
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-white transition hover:bg-white/10 lg:hidden"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              id="mobile-navigation"
              className="border-t border-white/10 bg-primary lg:hidden"
            >
              <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
                <div className="space-y-1">
                  {siteData.navigation.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block rounded-xl px-4 py-3 text-sm font-bold text-white transition hover:bg-white/8 hover:text-secondary"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <Link
                  href="/admissions"
                  onClick={() => setIsOpen(false)}
                  className="mt-4 block rounded-xl bg-secondary px-4 py-3 text-center text-sm font-bold text-white"
                >
                  Apply Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
