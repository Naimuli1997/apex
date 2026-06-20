'use client'

import { motion } from 'framer-motion'
import Button from './Button'
import GlassCard from './GlassCard'

export default function PopularRequests() {
  const vehicles = [
    { name: 'BMW M4 Competition', category: 'Performance' },
    { name: 'Porsche 911', category: 'Sports Car' },
    { name: 'Mercedes-AMG C63', category: 'Luxury' },
    { name: 'Audi RS5 Coupe', category: 'Performance' },
    { name: 'Lexus LC 500', category: 'Luxury' },
    { name: 'Cadillac Escalade', category: 'SUV' },
    { name: 'Range Rover Sport', category: 'Luxury SUV' },
    { name: 'BMW X5', category: 'SUV' },
    { name: 'Mercedes-Benz GLE', category: 'Luxury SUV' },
    { name: 'Honda Accord', category: 'Sedan' },
    { name: 'Toyota Camry', category: 'Sedan' },
    { name: 'Tesla Model Y', category: 'Electric' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-apex-text-white mb-4">
          Popular Lease Requests
        </h2>
        <p className="text-apex-text-gray max-w-2xl">
          These are some of the most requested vehicles. Don&apos;t see yours? We can still find it.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {vehicles.map((vehicle) => (
          <motion.div key={vehicle.name} variants={itemVariants}>
            <GlassCard className="group hover:border-apex-blue/50 transition-all duration-300 h-full">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs text-apex-blue uppercase tracking-wider mb-1">{vehicle.category}</p>
                  <h3 className="text-lg font-semibold text-apex-text-white">{vehicle.name}</h3>
                </div>
                <svg className="w-5 h-5 text-apex-blue opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
              <p className="text-xs text-apex-text-gray">
                Lease options vary by approval and availability.
              </p>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 glass-effect rounded-lg p-8 sm:p-12 text-center"
      >
        <h3 className="text-2xl sm:text-3xl font-bold text-apex-text-white mb-4">
          Don&apos;t See It Listed?
        </h3>
        <p className="text-apex-text-gray mb-8 max-w-2xl mx-auto">
          From daily drivers to performance cars, luxury SUVs, and special builds, send us what you want and we&apos;ll start the search.
        </p>
        <Button href="/find-my-car" size="lg">
          Start My Lease Search
        </Button>
      </motion.div>
    </section>
  )
}
