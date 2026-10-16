'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Search } from 'lucide-react'
import CTASection from '@/components/cta-section'
import { siteData } from '@/lib/site-data'

export default function FAQPage() {
  const { faq, cta } = siteData
  const [openIndex, setOpenIndex] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredFaqs = faq.categories
    .map((category) => ({
      ...category,
      items: category.items.filter(
        (item) =>
          item.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.a.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    }))
    .filter((category) => category.items.length > 0)

  return (
    <main className="bg-background overflow-hidden">
      <section className="relative overflow-hidden bg-primary px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(219,97,11,0.22),_transparent_28%)]" />
        <div className="relative mx-auto max-w-7xl">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.24em] text-secondary">
            FAQ
          </span>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">{faq.title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76 sm:text-base">{faq.subtitle}</p>
        </div>
      </section>

      <section className="sticky top-[68px] z-40 border-b border-[#db610b12] bg-background/96 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search FAQ"
              className="w-full rounded-2xl border border-[#db610b20] bg-white py-3 pl-11 pr-4 text-sm text-foreground outline-none transition focus:border-secondary"
            />
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-4xl">
          {filteredFaqs.length === 0 ? (
            <div className="clean-card p-8 text-center">
              <h2 className="text-2xl font-black text-primary">No results found</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">Try a different keyword or browse the categories below.</p>
            </div>
          ) : (
            <div className="space-y-8">
              {filteredFaqs.map((category, catIndex) => (
                <div key={category.category}>
                  <h2 className="mb-4 text-2xl font-black text-primary">{category.category}</h2>
                  <div className="space-y-3">
                    {category.items.map((item, itemIndex) => {
                      const id = `${catIndex}-${itemIndex}`
                      const isOpen = openIndex === id
                      return (
                        <motion.div
                          key={item.q}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: itemIndex * 0.05 }}
                          className="clean-card overflow-hidden"
                        >
                          <button
                            onClick={() => setOpenIndex(isOpen ? null : id)}
                            className="flex w-full items-start justify-between gap-4 p-5 text-left"
                          >
                            <h3 className="text-base font-black text-primary">{item.q}</h3>
                            <motion.div animate={{ rotate: isOpen ? 180 : 0 }} className="text-secondary">
                              <ChevronDown size={20} />
                            </motion.div>
                          </button>
                          <AnimatePresence>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden border-t border-[#db610b12]"
                              >
                                <p className="p-5 pt-4 text-sm leading-7 text-slate-600">{item.a}</p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection {...cta.faq} />
    </main>
  )
}
