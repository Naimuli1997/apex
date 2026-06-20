'use client'

import { motion } from 'framer-motion'
import Button from './Button'
import SectionNumber from './SectionNumber'

export default function FinalCTA() {
  return (
    <section className="relative w-full min-h-screen bg-apex-dark overflow-hidden py-24 lg:py-32">
      <SectionNumber number="06" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-96 lg:h-screen -ml-12 lg:-ml-12 order-2 lg:order-1"
          >
            <div
              className="absolute inset-0 rounded-lg overflow-hidden"
              style={{
                backgroundImage: 'url(/images/blue-bmw-hero.svg)',
                backgroundPosition: 'center',
                backgroundSize: 'cover',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-apex-dark/80" />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              READY TO
              <br />
              REACH YOUR
              <br />
              <span className="text-apex-blue">APEX?</span>
            </h2>

            <p className="text-base sm:text-lg text-apex-text-gray mb-8">
              Tell us what you want to drive. We&apos;ll help source the strongest lease options available.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/find-my-car" size="lg">
                Start My Lease Search
              </Button>
              <Button href="mailto:hello@apexleasing.com" variant="secondary" size="lg">
                Contact Apex
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
