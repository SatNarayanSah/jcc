'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

interface CTASectionProps {
  title: string
  description: string
  buttonText: string
  buttonHref: string
  buttonSecondary?: boolean
}

export default function CTASection({
  title,
  description,
  buttonText,
  buttonHref,
  buttonSecondary = false,
}: CTASectionProps) {
  return (
    <section className="">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className={`relative overflow-hidden rounded-[32px] border px-6 py-10 text-center sm:px-8 lg:px-12 ${
            buttonSecondary
              ? 'bg-white text-foreground border-[#db610b20]'
              : 'bg-primary text-white border-[#db610b30]'
          }`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(219,97,11,0.22),_transparent_28%)]" />
          <div className="relative">
            <h2 className={`text-3xl font-black sm:text-4xl ${buttonSecondary ? 'text-primary' : ''}`}>{title}</h2>
            <p className={`mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base ${buttonSecondary ? 'text-slate-600' : 'text-white/78'}`}>
              {description}
            </p>
            <Link
              href={buttonHref}
              className={`mt-6 inline-block rounded-xl px-6 py-3 text-sm font-bold transition ${
                buttonSecondary ? 'bg-secondary text-white hover:bg-primary' : 'bg-secondary text-white hover:bg-white hover:text-primary'
              }`}
            >
              {buttonText}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
