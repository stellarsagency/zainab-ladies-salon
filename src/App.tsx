import { useState } from 'react'
import { SmoothScroll } from './components/SmoothScroll'
import { Preloader } from './components/Preloader'
import { ScrollProgress } from './components/ScrollProgress'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Manifesto } from './components/Manifesto'
import { Services } from './components/Services'
import { HydraFacial } from './components/HydraFacial'
import { Offers } from './components/Offers'
import { Ritual } from './components/Ritual'
import { AtelierCode } from './components/AtelierCode'
import { Gallery } from './components/Gallery'
import { Highlights } from './components/Highlights'
import { Reviews } from './components/Reviews'
import { Booking } from './components/Booking'
import { Visit } from './components/Visit'
import { Footer } from './components/Footer'
import { WhatsAppButton } from './components/WhatsAppButton'
import { SERVICES } from './data/site'

const STRIP = [
  'HydraFacial',
  'Keratin',
  'Hair colour',
  'Henna',
  'Waxing',
  'Manicure',
  'Pedicure',
  'Al Rashidiya 3',
  'Women-owned',
]

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].name)

  return (
    <div className="min-h-screen bg-ivory">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-widest focus:text-ivory"
      >
        Skip to content
      </a>

      <SmoothScroll />
      <Preloader />
      <ScrollProgress />
      <Nav />

      <main id="main">
        <Hero />

        <div className="border-y border-gold/25 bg-espresso py-4 text-gold-light/90">
          <Marquee items={STRIP} duration={52} />
        </div>

        <Manifesto />
        <Services onSelect={setSelectedService} />
        <HydraFacial onSelect={setSelectedService} />
        <Offers />
        <Ritual />
        <AtelierCode />
        <Gallery />
        <Highlights />
        <Reviews />
        <Booking
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
        <Visit />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
