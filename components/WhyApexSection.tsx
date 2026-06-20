'use client'

import { motion } from 'framer-motion'
import Button from './Button'
import SectionNumber from './SectionNumber'

export default function WhyApexSection() {
  const benefits = [
    'Access Across Dealer Networks',
    'Flexible Leasing Options',
    'Transparent Deal Breakdown',
    'Concierge-Level Support',
    'Performance, Luxury, and Daily Drivers',
    'Hassle-Free Experience',
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="why-apex" className="relative w-full min-h-screen bg-apex-black overflow-hidden py-24 lg:py-32">
      <SectionNumber number="05" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs sm:text-sm font-semibold text-apex-text-gray uppercase tracking-widest mb-6">
              Why Choose Us
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-8">
              THE APEX
              <br />
              <span className="text-apex-blue">DIFFERENCE</span>
            </h2>

            {/* Benefits List */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4 mb-8"
            >
              {benefits.map((benefit) => (
                <motion.div key={benefit} variants={itemVariants} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-apex-blue flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-base text-apex-text-gray">{benefit}</span>
                </motion.div>
              ))}
            </motion.div>

            <p className="text-base sm:text-lg text-apex-text-gray mb-8">
              Apex Leasing gives you the flexibility of the market without the headache of shopping every dealer yourself.
            </p>

            <Button href="/find-my-car" size="lg">
              Get Started
            </Button>
          </motion.div>

          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-96 lg:h-screen lg:-mr-12"
          >
            <div
              className="absolute inset-0 rounded-lg overflow-hidden"
              style={{
                backgroundImage: 'url(/images/blue-bmw-hero.svg)',
                backgroundPosition: 'center',
                backgroundSize: 'cover',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-apex-black/80 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
