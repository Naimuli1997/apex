'use client'

import { motion } from 'framer-motion'

interface SectionNumberProps {
  number: string
}

export default function SectionNumber({ number }: SectionNumberProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="fixed right-8 top-1/2 -translate-y-1/2 text-5xl font-bold text-apex-blue/30"
    >
      {number}
    </motion.div>
  )
}
