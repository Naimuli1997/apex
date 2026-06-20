import Navbar from '@/components/Navbar'
import ScrollProgress from '@/components/ScrollProgress'
import Footer from '@/components/Footer'
import VehicleRequestForm from '@/components/VehicleRequestForm'
import PopularRequests from '@/components/PopularRequests'

export const metadata = {
  title: 'Find My Car | APEX LEASING',
  description: 'Tell us what you want. We\'ll find the best lease for you.',
}

export default function FindMyCarPage() {
  return (
    <main className="bg-apex-black">
      <ScrollProgress />
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-[60vh] bg-apex-dark flex items-center pt-24 pb-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-semibold text-apex-text-gray uppercase tracking-widest mb-6">
              Vehicle Sourcing
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Tell Us What You Want.
              <br />
              <span className="text-apex-blue">We&apos;ll Find The Best Lease.</span>
            </h1>
            <p className="text-base sm:text-lg text-apex-text-gray max-w-3xl mx-auto leading-relaxed">
              We are not limited to one lot. Apex Leasing works across dealership networks, broker specials, lease programs, and available market opportunities to help source your ideal vehicle.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-apex-text-white mb-4">
              Vehicle Request Form
            </h2>
            <p className="text-apex-text-gray">
              Fill out the details below and Apex Leasing will begin searching for your ideal vehicle.
            </p>
          </div>
          <VehicleRequestForm />
        </div>
      </section>

      {/* Popular Requests Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-apex-black">
        <div className="max-w-7xl mx-auto w-full">
          <PopularRequests />
        </div>
      </section>

      {/* How Sourcing Works */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-apex-dark">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-apex-text-white mb-12 text-center">
            How Our Sourcing Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                number: '01',
                title: 'Submit Your Request',
                description: 'Tell us your make, model, budget, ZIP code, credit range, and timeline.',
              },
              {
                number: '02',
                title: 'We Search The Market',
                description: 'We look across dealer networks, current programs, and available lease opportunities.',
              },
              {
                number: '03',
                title: 'We Compare Your Options',
                description: 'We help compare payment, due at signing, mileage, terms, taxes, and fees.',
              },
              {
                number: '04',
                title: 'You Choose Your Path',
                description: 'You decide which available option works best and we help coordinate.',
              },
            ].map((step) => (
              <div key={step.number} className="glass-effect rounded-lg p-6">
                <div className="text-3xl font-bold text-apex-blue/40 mb-3">{step.number}</div>
                <h3 className="text-lg font-semibold text-apex-text-white mb-2">{step.title}</h3>
                <p className="text-sm text-apex-text-gray">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-apex-black">
        <div className="max-w-4xl mx-auto glass-effect rounded-lg p-8 sm:p-12">
          <h3 className="text-2xl font-bold text-apex-text-white mb-4">Important Information</h3>
          <p className="text-apex-text-gray leading-relaxed">
            Vehicle availability, pricing, payments, and approvals vary by dealer, lender, credit profile, location, incentives, taxes, fees, and market conditions. Apex Leasing helps source and present available options but does not guarantee approval or exact pricing until confirmed by the dealer and lender.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
