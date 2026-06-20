'use client'

import { useState } from 'react'
import Button from './Button'
import { motion } from 'framer-motion'

export default function VehicleRequestForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    zipCode: '',
    desiredMake: '',
    desiredModel: '',
    newOrPreOwned: 'new',
    monthlyBudget: '',
    downPayment: '',
    creditRange: 'excellent',
    leaseTerm: '36',
    annualMileage: '12000',
    features: '',
    colorPreference: '',
    timeline: 'within-3-months',
    tradeIn: 'no',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Connect to backend (Supabase, Airtable, CRM, email, SMS, webhook)
    console.log('Vehicle Request Submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        zipCode: '',
        desiredMake: '',
        desiredModel: '',
        newOrPreOwned: 'new',
        monthlyBudget: '',
        downPayment: '',
        creditRange: 'excellent',
        leaseTerm: '36',
        annualMileage: '12000',
        features: '',
        colorPreference: '',
        timeline: 'within-3-months',
        tradeIn: 'no',
        message: '',
      })
      setSubmitted(false)
    }, 5000)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-effect rounded-lg p-8 sm:p-12 text-center max-w-2xl mx-auto"
      >
        <div className="w-16 h-16 bg-apex-blue/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-apex-blue" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-apex-text-white mb-4">Request Received</h3>
        <p className="text-apex-text-gray">
          Your vehicle request has been submitted. Apex Leasing will review your details and begin searching available options. We&apos;ll contact you soon.
        </p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="glass-effect rounded-lg p-6 sm:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white placeholder-apex-text-gray focus:border-apex-blue focus:outline-none transition-colors"
            placeholder="John Doe"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white placeholder-apex-text-gray focus:border-apex-blue focus:outline-none transition-colors"
            placeholder="(555) 123-4567"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white placeholder-apex-text-gray focus:border-apex-blue focus:outline-none transition-colors"
            placeholder="john@example.com"
          />
        </div>

        {/* ZIP Code */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">ZIP Code</label>
          <input
            type="text"
            name="zipCode"
            value={formData.zipCode}
            onChange={handleChange}
            required
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white placeholder-apex-text-gray focus:border-apex-blue focus:outline-none transition-colors"
            placeholder="90210"
          />
        </div>

        {/* Desired Make */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">Desired Make</label>
          <input
            type="text"
            name="desiredMake"
            value={formData.desiredMake}
            onChange={handleChange}
            required
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white placeholder-apex-text-gray focus:border-apex-blue focus:outline-none transition-colors"
            placeholder="BMW"
          />
        </div>

        {/* Desired Model */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">Desired Model</label>
          <input
            type="text"
            name="desiredModel"
            value={formData.desiredModel}
            onChange={handleChange}
            required
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white placeholder-apex-text-gray focus:border-apex-blue focus:outline-none transition-colors"
            placeholder="M4 Competition"
          />
        </div>

        {/* New or Pre-Owned */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">New or Pre-Owned</label>
          <select
            name="newOrPreOwned"
            value={formData.newOrPreOwned}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white focus:border-apex-blue focus:outline-none transition-colors"
          >
            <option value="new">New</option>
            <option value="preowned">Pre-Owned</option>
          </select>
        </div>

        {/* Monthly Budget */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">Monthly Budget</label>
          <input
            type="text"
            name="monthlyBudget"
            value={formData.monthlyBudget}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white placeholder-apex-text-gray focus:border-apex-blue focus:outline-none transition-colors"
            placeholder="$800"
          />
        </div>

        {/* Down Payment */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">Down Payment</label>
          <input
            type="text"
            name="downPayment"
            value={formData.downPayment}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white placeholder-apex-text-gray focus:border-apex-blue focus:outline-none transition-colors"
            placeholder="$3000"
          />
        </div>

        {/* Credit Range */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">Credit Range</label>
          <select
            name="creditRange"
            value={formData.creditRange}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white focus:border-apex-blue focus:outline-none transition-colors"
          >
            <option value="excellent">Excellent (750+)</option>
            <option value="good">Good (700-749)</option>
            <option value="fair">Fair (650-699)</option>
            <option value="building">Building Credit</option>
          </select>
        </div>

        {/* Lease Term */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">Lease Term</label>
          <select
            name="leaseTerm"
            value={formData.leaseTerm}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white focus:border-apex-blue focus:outline-none transition-colors"
          >
            <option value="24">24 months</option>
            <option value="36">36 months</option>
            <option value="48">48 months</option>
            <option value="60">60 months</option>
          </select>
        </div>

        {/* Annual Mileage */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">Annual Mileage</label>
          <select
            name="annualMileage"
            value={formData.annualMileage}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white focus:border-apex-blue focus:outline-none transition-colors"
          >
            <option value="10000">10,000 miles/year</option>
            <option value="12000">12,000 miles/year</option>
            <option value="15000">15,000 miles/year</option>
            <option value="18000">18,000 miles/year</option>
            <option value="20000">20,000+ miles/year</option>
          </select>
        </div>

        {/* Color Preference */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">Color Preference</label>
          <input
            type="text"
            name="colorPreference"
            value={formData.colorPreference}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white placeholder-apex-text-gray focus:border-apex-blue focus:outline-none transition-colors"
            placeholder="e.g., Blue, Black, Silver"
          />
        </div>

        {/* Timeline */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">Timeline</label>
          <select
            name="timeline"
            value={formData.timeline}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white focus:border-apex-blue focus:outline-none transition-colors"
          >
            <option value="within-1-month">Within 1 month</option>
            <option value="within-3-months">Within 3 months</option>
            <option value="within-6-months">Within 6 months</option>
            <option value="flexible">Flexible</option>
          </select>
        </div>

        {/* Trade-In */}
        <div>
          <label className="block text-sm font-semibold text-apex-text-white mb-2">Do you have a trade-in?</label>
          <select
            name="tradeIn"
            value={formData.tradeIn}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white focus:border-apex-blue focus:outline-none transition-colors"
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
      </div>

      {/* Must-Have Features */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-apex-text-white mb-2">Must-Have Features</label>
        <input
          type="text"
          name="features"
          value={formData.features}
          onChange={handleChange}
          className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white placeholder-apex-text-gray focus:border-apex-blue focus:outline-none transition-colors"
          placeholder="e.g., Panoramic sunroof, Sport package, Navigation"
        />
      </div>

      {/* Message */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-apex-text-white mb-2">Additional Notes</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-apex-text-white placeholder-apex-text-gray focus:border-apex-blue focus:outline-none transition-colors"
          placeholder="Tell us anything else we should know..."
        />
      </div>

      <Button type="submit" size="lg" className="w-full">
        Submit Vehicle Request
      </Button>
    </form>
  )
}
