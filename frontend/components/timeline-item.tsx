'use client'

import { motion } from 'framer-motion'

interface TimelineItemProps {
  year: string
  title: string
  description: string
  isEven?: boolean
  index?: number
}

export default function TimelineItem({
  year,
  title,
  description,
  isEven = false,
  index = 0
}: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="flex gap-8 mb-12 items-start"
    >
      {/* Left side */}
      <div className={`flex-1 ${isEven ? 'order-2 text-right' : 'order-1'}`}>
        <h4 className="text-2xl font-bold text-foreground mb-2">{title}</h4>
        <p className="text-foreground/70 leading-relaxed">{description}</p>
      </div>

      {/* Center dot */}
      <div className="order-none relative z-10 mt-2">
        <div className="w-6 h-6 bg-gradient-to-r from-primary to-secondary rounded-full border-4 border-background shadow-lg" />
      </div>

      {/* Right side */}
      <div className={`flex-1 ${isEven ? 'order-1' : 'order-2'}`}>
        <div className="inline-block px-4 py-2 bg-primary text-white rounded-full font-bold">
          {year}
        </div>
      </div>
    </motion.div>
  )
}
