'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface StatProps {
  label: string
  value: string | number
  suffix?: string
  delay?: number
}

function StatCounter({ label, value, suffix = '', delay = 0 }: StatProps) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const numValue = typeof value === 'string' ? parseInt(value) : value
    let current = 0
    const increment = numValue / 50

    const timer = setInterval(() => {
      current += increment
      if (current >= numValue) {
        setDisplayValue(numValue)
        clearInterval(timer)
      } else {
        setDisplayValue(Math.floor(current))
      }
    }, 30)

    return () => clearInterval(timer)
  }, [value])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
        {displayValue}
        {suffix}
      </div>
      <p className="text-foreground/60 text-base sm:text-lg font-medium">{label}</p>
    </motion.div>
  )
}

interface StatisticsCounterProps {
  stats: Array<{
    label: string
    value: string | number
    suffix?: string
  }>
}

export default function StatisticsCounter({ stats }: StatisticsCounterProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-16">
      {stats.map((stat, idx) => (
        <StatCounter
          key={idx}
          label={stat.label}
          value={stat.value}
          suffix={stat.suffix}
          delay={idx * 0.1}
        />
      ))}
    </div>
  )
}
