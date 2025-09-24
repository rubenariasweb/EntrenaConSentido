import Hero from '../components/Hero'
import Benefits from '../components/Benefits'
import HowItWorks from '../components/HowItWorks'
import Packages from '../components/Packages'
import FAQ from '../components/FAQ'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'
import ContactForm from '../components/ContactForm'

export default function Page() {
  return (
    <div>
      <main className="container">
        <Hero />
        <Benefits />
        <HowItWorks />
        <Testimonials />
        <Packages />
        <FAQ />
        <div id="contacto" className="mt-8 card p-6">
          <h2 className="text-xl font-bold mb-4 text-center">Cuéntame sobre ti</h2>
          <p className="text-slate-600 text-center mb-4">
            Completa esta breve encuesta para que pueda diseñar un plan que se adapte a ti.
          </p>
          <ContactForm />
        </div>
      </main>
      <Footer />
    </div>
  )
}
