'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

interface TestimonialCardProps {
  quote: string
  author: string
  role: string
  rating?: number
  index?: number
}

export default function TestimonialCard({
  quote,
  author,
  role,
  rating = 5,
  index = 0
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="p-8 bg-white rounded-2xl border border-border/50 shadow-lg hover:shadow-xl transition-all"
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={18} className="fill-secondary text-secondary" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-foreground/70 mb-6 leading-relaxed italic">{`"${quote}"`}</p>

      {/* Author */}
      <div>
        <p className="font-bold text-foreground">{author}</p>
        <p className="text-sm text-foreground/60">{role}</p>
      </div>
    </motion.div>
  )
}
