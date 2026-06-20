'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Footer() {
  const footerLinks = [
    {
      title: 'Navigation',
      links: [
        { label: 'Find My Car', href: '/find-my-car' },
        { label: 'How It Works', href: '/#how-it-works' },
        { label: 'Why Apex', href: '/#why-apex' },
        { label: 'Apply', href: '/apply' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: 'Instagram', href: '#' },
        { label: 'TikTok', href: '#' },
        { label: 'YouTube', href: '#' },
        { label: 'Contact', href: 'mailto:hello@apexleasing.com' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms & Conditions', href: '#' },
      ],
    },
  ]

  return (
    <footer className="bg-apex-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold text-apex-text-white tracking-widest mb-4">
              APEX LEASING
            </h3>
            <p className="text-sm text-apex-text-gray">
              Premium performance cars. Flexible leasing. Unlimited experience.
            </p>
          </motion.div>

          {/* Link Sections */}
          {footerLinks.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: (idx + 1) * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-sm font-semibold text-apex-text-white mb-4 uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-apex-text-gray hover:text-apex-blue transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-sm text-apex-text-gray"
          >
            © 2026 Apex Leasing. All rights reserved. | Lease options vary by approval, location, incentives, dealer availability, taxes, and fees.
          </motion.p>
        </div>
      </div>
    </footer>
  )
}
