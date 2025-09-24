import { Mail, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="mt-20 bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Marca */}
        <div>
          <h3 className="text-xl font-bold text-white">EntrenaConSentido</h3>
          <p className="mt-2 text-sm text-gray-400">
            Coaching nutricional & entrenamiento <br /> Madrid - Toledo
          </p>
        </div>

        {/* Navegación rápida */}
        <div className="flex flex-col space-y-2">
          <a href="#como-trabajo" className="hover:text-white transition">Cómo trabajo</a>
          <a href="#planes" className="hover:text-white transition">Planes</a>
          <a href="#testimonios" className="hover:text-white transition">Testimonios</a>
          <a href="#faq" className="hover:text-white transition">FAQ</a>
          <a href="#contacto" className="hover:text-white transition">Contacto</a>
        </div>

        {/* Contacto / redes */}
        <div className="flex flex-col space-y-3">
          <a
            href="mailto:rubenariasweb@gmail.com"
            className="flex items-center gap-2 hover:text-white transition"
          >
            <Mail size={18} /> Correo
          </a>
          <a
            href="https://instagram.com/_.aariaas"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-white transition"
          >
            <Instagram size={18} /> Instagram
          </a>
        </div>
      </div>

      {/* Créditos */}
      <div className="text-center text-xs text-gray-500 mt-10">
        © {new Date().getFullYear()} EntrenaConSentido. Todos los derechos reservados.
      </div>
    </footer>
  )
}
