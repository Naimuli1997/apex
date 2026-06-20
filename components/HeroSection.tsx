'use client'

import { motion } from 'framer-motion'
import Button from './Button'
import SectionNumber from './SectionNumber'

interface HeroSectionProps {
  imageSrc?: string
}

export default function HeroSection({ imageSrc = '/images/blue-bmw-hero.svg' }: HeroSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative w-full h-screen bg-apex-black overflow-hidden">
      <SectionNumber number="01" />

      {/* Background with gradient overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-gradient-to-r from-apex-black via-transparent to-apex-black"
          style={{
            backgroundImage: `url(${imageSrc})`,
            backgroundPosition: 'center right',
            backgroundSize: 'cover',
            backgroundAttachment: 'fixed',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-apex-black/80 via-apex-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-4 sm:px-6 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <motion.p
            variants={itemVariants}
            className="text-xs sm:text-sm font-semibold text-apex-text-gray uppercase tracking-widest mb-6"
          >
            Drive Excellence
          </motion.p>

          {/* Main Headline */}
          <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            LEASE
            <br />
            <span className="text-apex-blue">BEYOND</span>
            <br />
            LIMITS
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-apex-text-gray mb-8 max-w-xl leading-relaxed"
          >
            Premium performance cars. Flexible leasing. Unlimited experience.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <Button href="/find-my-car" size="lg">
              Start My Search
            </Button>
            <Button href="/#how-it-works" variant="secondary" size="lg">
              How It Works
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-8 left-0 right-0 flex justify-center items-center gap-2"
        >
          <svg className="w-4 h-4 text-apex-text-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
          <p className="text-xs text-apex-text-gray uppercase tracking-widest">Scroll to explore</p>
        </motion.div>
      </div>
    </section>
  )
}
