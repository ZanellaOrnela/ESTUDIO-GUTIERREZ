import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Servicios from '@/components/Servicios'
import ComoTrabajamos from '@/components/ComoTrabajamos'
import PorQueElegirnos from '@/components/PorQueElegirnos'
import FAQ from '@/components/FAQ'
import Contacto from '@/components/Contacto'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import RevealProvider from '@/components/RevealProvider'
import BandaDestacados from '@/components/BandaDestacados'
import BandaCTA from '@/components/BandaCTA'
import QuienesSomos from '@/components/QuienesSomos'

export default function Page() {
  return (
    <main className="load-reveal">
      <Header />
      <RevealProvider>
        <Hero />
        <QuienesSomos />
        <Servicios />
        <BandaDestacados />
        <ComoTrabajamos />
        <PorQueElegirnos />
        <BandaCTA />
        <FAQ />
        <Contacto />
        <Footer />
      </RevealProvider>
      <WhatsAppFloat />
    </main>
  )
}


