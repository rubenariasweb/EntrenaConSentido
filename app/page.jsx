import Hero from '../components/Hero'
import Benefits from '../components/Benefits'
import HowItWorks from '../components/HowItWorks'
import Packages from '../components/Packages'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'
import CalendlyEmbed from '../components/CalendlyEmbed'

export default function Page() {
  return (
    <div>
      <main className="container">
        <Hero />
        <Benefits />
        <HowItWorks />
        <Packages />
        <Testimonials />
        <FAQ />
        <div id="contacto" className="mt-8 card">
          <h2 className="text-xl font-bold mb-2">Reserva tu sesión gratuita</h2>
          {/* Imagen de alguien reservando cita */}
          
          <CalendlyEmbed url="https://calendly.com/rubenariasweb/30min" />
        </div>
      </main>
      <Footer />
    </div>
  )
}