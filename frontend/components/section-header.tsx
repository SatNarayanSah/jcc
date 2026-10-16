'use client'

import { motion } from 'framer-motion'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  description?: string
  accent?: boolean
  centered?: boolean
}

export default function SectionHeader({
  title,
  subtitle,
  description,
  accent = false,
  centered = true,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`mb-16 ${centered ? 'text-center' : ''}`}
    >
      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${
            accent
              ? 'bg-secondary/10 text-secondary'
              : 'bg-primary/10 text-primary'
          }`}
        >
          {subtitle}
        </motion.p>
      )}

      {/* Title */}
      <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`${
            accent
              ? 'bg-gradient-to-r from-secondary to-secondary-light'
              : 'bg-gradient-to-r from-primary to-primary-light'
          } bg-clip-text text-transparent`}
        >
          {title}
        </motion.span>
      </h2>

      {/* Description */}
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-foreground/60 text-lg max-w-2xl mx-auto"
        >
          {description}
        </motion.p>
      )}

      {/* Decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className={`h-1 w-16 mx-auto rounded-full mt-8 ${
          accent
            ? 'bg-gradient-to-r from-secondary to-secondary-light'
            : 'bg-gradient-to-r from-primary to-primary-light'
        }`}
      />
    </motion.div>
  )
}
