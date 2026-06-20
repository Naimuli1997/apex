'use client'

import { motion } from 'framer-motion'
import Button from './Button'
import GlassCard from './GlassCard'
import SectionNumber from './SectionNumber'

export default function SourcingSection() {
  const vehicles = [
    'BMW M4 Competition',
    'Porsche 911',
    'Mercedes-AMG C63',
    'Audi RS5 Coupe',
    'Cadillac Escalade',
    'Range Rover Sport',
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section className="relative w-full min-h-screen bg-apex-black overflow-hidden py-24 lg:py-32">
      <SectionNumber number="03" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-xs sm:text-sm font-semibold text-apex-text-gray uppercase tracking-widest mb-6">
            Vehicle Sourcing
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            ANY CAR.
            <br />
            ANY DEALER.
            <br />
            ONE <span className="text-apex-blue">APEX</span> DEAL.
          </h2>

          <p className="text-base sm:text-lg text-apex-text-gray max-w-3xl leading-relaxed">
            We are not limited to one lot. Tell us what you want and Apex Leasing searches dealership networks, lease programs, and available market offers to help find your strongest options.
          </p>
        </motion.div>

        {/* Vehicle Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {vehicles.map((vehicle, idx) => (
            <motion.div key={vehicle} variants={itemVariants}>
              <GlassCard className="group hover:border-apex-blue/50 transition-all duration-300 h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-apex-blue/10 rounded-lg mb-4 group-hover:bg-apex-blue/20 transition-colors" />
                  <h3 className="text-lg font-semibold text-apex-text-white mb-2">{vehicle}</h3>
                  <p className="text-sm text-apex-text-gray">
                    Request your ideal vehicle and we&apos;ll search available options.
                  </p>
                </div>
                <Button href="/find-my-car" variant="secondary" size="sm" className="w-full mt-6">
                  Request Quote
                </Button>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs sm:text-sm text-apex-text-gray"
        >
          Lease options vary by approval, location, incentives, dealer availability, taxes, and fees.
        </motion.p>
      </div>
    </section>
  )
}
