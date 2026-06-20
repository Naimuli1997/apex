import Navbar from '@/components/Navbar'
import ScrollProgress from '@/components/ScrollProgress'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import SourcingSection from '@/components/SourcingSection'
import HowItWorksSection from '@/components/HowItWorksSection'
import WhyApexSection from '@/components/WhyApexSection'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="bg-apex-black">
      <ScrollProgress />
      <Navbar />
      <HeroSection imageSrc="/images/blue-bmw-hero.svg" />
      <AboutSection />
      <SourcingSection />
      <HowItWorksSection />
      <WhyApexSection />
      <FinalCTA />
      <Footer />
    </main>
  )
}
