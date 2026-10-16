'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ProgramCardProps {
  icon: React.ReactNode
  title: string
  description: string
  duration: string
  level: string
  highlights: string[]
  href?: string
}

export default function ProgramCard({
  icon,
  title,
  description,
  duration,
  level,
  highlights,
  href = '/courses'
}: ProgramCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group h-full"
    >
      <div className="h-full p-8 bg-white rounded-2xl border border-border/50 hover:border-secondary/30 hover:shadow-2xl transition-all flex flex-col">
        {/* Icon */}
        <div className="p-4 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl w-fit mb-6 text-secondary group-hover:scale-110 transition-transform">
          {icon}
        </div>

        {/* Header */}
        <h3 className="text-2xl font-bold text-foreground mb-3">{title}</h3>
        <p className="text-foreground/70 mb-6 leading-relaxed">{description}</p>

        {/* Meta Info */}
        <div className="flex gap-4 mb-6 pb-6 border-b border-border/50">
          <div>
            <p className="text-xs text-foreground/60 uppercase font-semibold">Duration</p>
            <p className="text-sm font-bold text-foreground">{duration}</p>
          </div>
          <div>
            <p className="text-xs text-foreground/60 uppercase font-semibold">Level</p>
            <p className="text-sm font-bold text-foreground">{level}</p>
          </div>
        </div>

        {/* Highlights */}
        <ul className="space-y-2 mb-8 flex-1">
          {highlights.map((highlight, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-foreground/70">
              <span className="text-secondary font-bold mt-1">•</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          href={href}
          className="inline-flex items-center gap-2 text-secondary font-bold group-hover:gap-3 transition-all"
        >
          Learn More
          <ArrowRight size={18} />
        </Link>
      </div>
    </motion.div>
  )
}
