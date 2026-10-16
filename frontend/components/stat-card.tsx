'use client'

import { motion } from 'framer-motion'

interface StatCardProps {
  number: string
  label: string
  icon?: React.ReactNode
  index?: number
}

export default function StatCard({
  number,
  label,
  icon,
  index = 0
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="group text-center"
    >
      <div className="p-8 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl border border-border/50 mb-6 group-hover:shadow-lg transition-all">
        {icon && (
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-white rounded-lg text-secondary">
              {icon}
            </div>
          </div>
        )}
        <div className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          {number}
        </div>
      </div>
      <p className="text-lg font-semibold text-foreground">{label}</p>
    </motion.div>
  )
}
