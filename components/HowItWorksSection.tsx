'use client'

import { motion } from 'framer-motion'
import SectionNumber from './SectionNumber'

export default function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      title: 'Tell Us What You Want',
      description: 'Submit your desired vehicle, budget, credit range, ZIP code, and timeline.',
    },
    {
      number: '02',
      title: 'We Search Dealer Networks',
      description: 'Apex checks dealership offers, broker specials, lease programs, and available market options.',
    },
    {
      number: '03',
      title: 'We Structure The Deal',
      description: 'We compare terms, payment, due at signing, mileage, approval requirements, and available incentives.',
    },
    {
      number: '04',
      title: 'You Choose & Drive',
      description: 'You review the best available options and move forward with confidence.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="how-it-works" className="relative w-full min-h-screen bg-apex-dark overflow-hidden py-24 lg:py-32">
      <SectionNumber number="04" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-xs sm:text-sm font-semibold text-apex-text-gray uppercase tracking-widest mb-6">
            Process
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            SIMPLE.
            <br />
            FLEXIBLE.
            <br />
            <span className="text-apex-blue">BUILT FOR YOU.</span>
          </h2>
        </motion.div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {steps.map((step) => (
            <motion.div key={step.number} variants={itemVariants}>
              <div className="glass-effect rounded-lg p-6 h-full flex flex-col">
                <div className="text-4xl font-bold text-apex-blue/40 mb-4">{step.number}</div>
                <h3 className="text-lg font-semibold text-apex-text-white mb-3">{step.title}</h3>
                <p className="text-sm text-apex-text-gray leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
