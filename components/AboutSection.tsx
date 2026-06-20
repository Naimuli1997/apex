'use client'

import { motion } from 'framer-motion'
import Button from './Button'
import SectionNumber from './SectionNumber'

export default function AboutSection() {
  return (
    <section className="relative w-full min-h-screen bg-apex-dark overflow-hidden">
      <SectionNumber number="02" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs sm:text-sm font-semibold text-apex-text-gray uppercase tracking-widest mb-6">
              About Us
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              MORE THAN
              <br />
              <span className="text-apex-blue">A LEASE</span>
            </h2>

            <p className="text-base sm:text-lg text-apex-text-gray mb-8 leading-relaxed">
              At Apex Leasing, driving is more than getting from point A to point B. It is about freedom, precision, and the vehicle that defines you.
            </p>

            <Button href="#" variant="secondary">
              Learn More
            </Button>
          </motion.div>

          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-96 lg:h-screen lg:-mr-12 -mb-12"
          >
            <div
              className="absolute inset-0 rounded-lg overflow-hidden"
              style={{
                backgroundImage: 'url(/images/porsche-rear-wing.svg)',
                backgroundPosition: 'center',
                backgroundSize: 'cover',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-apex-dark/50" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
