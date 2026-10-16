'use client'

import { motion } from 'framer-motion'

interface TeamCardProps {
  name: string
  role: string
  bio: string
  index?: number
}

export default function TeamCard({
  name,
  role,
  bio,
  index = 0
}: TeamCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group text-center"
    >
      {/* Avatar */}
      <div className="w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border-4 border-primary/10 group-hover:border-secondary transition-all" />

      {/* Info */}
      <h3 className="text-lg font-bold text-foreground mb-1">{name}</h3>
      <p className="text-secondary font-semibold text-sm mb-3">{role}</p>
      <p className="text-foreground/70 text-sm leading-relaxed">{bio}</p>
    </motion.div>
  )
}
