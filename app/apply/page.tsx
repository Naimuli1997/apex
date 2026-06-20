import Navbar from '@/components/Navbar'
import ScrollProgress from '@/components/ScrollProgress'
import Footer from '@/components/Footer'
import ApplyForm from '@/components/ApplyForm'
import GlassCard from '@/components/GlassCard'

export const metadata = {
  title: 'Apply | APEX LEASING',
  description: 'Start your Apex Leasing application.',
}

export default function ApplyPage() {
  const trustCards = [
    {
      icon: '🔒',
      title: 'Secure Request',
      description: 'Your information is protected and never shared without consent.',
    },
    {
      icon: '⚡',
      title: 'Fast Review',
      description: 'We review applications quickly and contact you within 24 hours.',
    },
    {
      icon: '👤',
      title: 'Concierge Support',
      description: 'Dedicated support from our leasing specialists throughout the process.',
    },
    {
      icon: '✨',
      title: 'No Pressure',
      description: 'Explore options at your pace with zero pressure or hidden fees.',
    },
  ]

  return (
    <main className="bg-apex-black">
      <ScrollProgress />
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-[60vh] bg-apex-dark flex items-center pt-24 pb-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              START YOUR
              <br />
              <span className="text-apex-blue">APEX LEASE</span>
            </h1>
            <p className="text-base sm:text-lg text-apex-text-gray max-w-3xl mx-auto leading-relaxed">
              Submit your details and Apex Leasing will help review your lease path and available options.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-12 bg-apex-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {trustCards.map((card) => (
              <GlassCard key={card.title}>
                <div className="text-4xl mb-3">{card.icon}</div>
                <h3 className="text-lg font-semibold text-apex-text-white mb-2">{card.title}</h3>
                <p className="text-sm text-apex-text-gray">{card.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-apex-dark">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-apex-text-white mb-8 text-center">
            Your Application
          </h2>
          <ApplyForm />
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-16 px-4 sm:px-6 lg:px-12 bg-apex-black">
        <div className="max-w-4xl mx-auto glass-effect rounded-lg p-8 text-center">
          <p className="text-sm text-apex-text-gray">
            Submitting this form does not guarantee approval, pricing, or vehicle availability. Final terms depend on lender approval, dealer confirmation, taxes, fees, incentives, and market conditions.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
