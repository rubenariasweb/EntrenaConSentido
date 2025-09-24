'use client'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#como-trabajo', label: 'Cómo trabajo' },
  { href: '#testimonios', label: 'Testimonios' },
   { href: '#planes', label: 'Planes' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 shadow bg-blue-600" role="navigation" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <a href="#" className="font-extrabold text-xl text-white tracking-tight">
          EntrenaConSentido
        </a>

        {/* Links desktop */}
        <div className="hidden md:flex gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-white font-medium hover:text-gray-100 transition group"
            >
              {link.label}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Botón mobile */}
        <button
          className="md:hidden text-white p-2 rounded hover:bg-white/10 transition"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Menú mobile */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-blue-700 ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="block px-6 py-3 text-white font-medium hover:bg-white/10 transition"
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
