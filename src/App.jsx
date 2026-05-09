import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SocialProof from './components/SocialProof'
import PainPoints from './components/PainPoints'
import WhatIs from './components/WhatIs'
import Powerlifting from './components/Powerlifting'
import Schedule from './components/Schedule'
import Pricing from './components/Pricing'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import FAQ from './components/FAQ'
import BookingCTA from './components/BookingCTA'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import WhatsAppButton from './components/WhatsAppButton'
import BackToTop from './components/BackToTop'
import StickyMobileCTA from './components/StickyMobileCTA'
import LiveNotification from './components/LiveNotification'

export default function App() {
  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <PainPoints />
        <WhatIs />
        <Powerlifting />
        <Schedule />
        <Pricing />
        <HowItWorks />
        <Testimonials />
        <Location />
        <FAQ />
        <BookingCTA />
      </main>
      <Footer />
      <CookieBanner />
      <WhatsAppButton />
      <BackToTop />
      <StickyMobileCTA />
      <LiveNotification />
    </>
  )
}
