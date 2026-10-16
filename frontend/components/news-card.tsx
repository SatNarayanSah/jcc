'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'

interface NewsCardProps {
  title: string
  excerpt: string
  date: string
  category: string
  index?: number
}

export default function NewsCard({
  title,
  excerpt,
  date,
  category,
  index = 0
}: NewsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group h-full p-6 bg-white rounded-xl border border-border/50 hover:border-secondary/30 hover:shadow-lg transition-all flex flex-col"
    >
      {/* Category Badge */}
      <div className="mb-4">
        <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full">
          {category}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-secondary transition-colors line-clamp-2">
        {title}
      </h3>

      {/* Excerpt */}
      <p className="text-foreground/70 text-sm mb-6 flex-1 line-clamp-2">{excerpt}</p>

      {/* Meta */}
      <div className="flex items-center justify-between pt-4 border-t border-border/50">
        <div className="flex items-center gap-2 text-xs text-foreground/60">
          <Calendar size={14} />
          {date}
        </div>
        <ArrowRight size={16} className="text-secondary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
      </div>
    </motion.div>
  )
}
