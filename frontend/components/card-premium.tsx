'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface PremiumCardProps {
  icon?: ReactNode
  title: string
  description: string
  gradient?: boolean
  delay?: number
  onClick?: () => void
  href?: string
  accent?: boolean
}

export default function PremiumCard({
  icon,
  title,
  description,
  gradient = false,
  delay = 0,
  onClick,
  href,
  accent = false,
}: PremiumCardProps) {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className={`relative group h-full p-8 rounded-2xl transition-all duration-300 ${
        accent
          ? 'bg-gradient-to-br from-secondary to-secondary-light text-white shadow-lg hover:shadow-2xl'
          : 'bg-white/80 backdrop-blur-md border border-white/20 shadow-xl hover:shadow-2xl'
      }`}
    >
      {/* Background gradient */}
      {gradient && !accent && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}

      {/* Border accent on hover */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-secondary/50 transition-colors duration-300" />

      <div className="relative z-10">
        {/* Icon */}
        {icon && (
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className={`mb-4 inline-flex p-3 rounded-lg ${
              accent
                ? 'bg-white/20 text-white'
                : 'bg-gradient-to-br from-primary/10 to-secondary/10 text-primary'
            }`}
          >
            {icon}
          </motion.div>
        )}

        {/* Title */}
        <h3 className="text-xl font-bold mb-3 leading-tight">{title}</h3>

        {/* Description */}
        <p className={`text-sm leading-relaxed ${accent ? 'text-white/90' : 'text-foreground/70'}`}>
          {description}
        </p>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-secondary to-secondary-light w-0 group-hover:w-full transition-all duration-500 rounded-bl-2xl" />
    </motion.div>
  )

  if (href) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    )
  }

  return (
    <button onClick={onClick} className="block w-full text-left">
      {content}
    </button>
  )
}
