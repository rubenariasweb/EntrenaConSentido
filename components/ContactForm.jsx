'use client'

import { useState } from 'react'

export default function ContactForm() {
const [formData, setFormData] = useState({
  name: '',
  email: '',
  age: '',
  goal: '',
  trainingFrequency: '',
  message: '',
})

const [status, setStatus] = useState(null)


const handleChange = (e) => {
  setFormData({ ...formData, [e.target.name]: e.target.value })
}

const handleSubmit = async (e) => {
  e.preventDefault()
  setStatus('loading')

    try {
      const response = await fetch('https://formspree.io/f/xvgwoynr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({
          name: '',
          email: '',
          age: '',
          goal: '',
          trainingFrequency: '',
          message: '',
        })
      } else {
        setStatus('error')
      }
    } catch (err) {
      console.error('Error al enviar el formulario:', err)
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="mt-20 bg-gray-50 py-16 px-6 rounded-3xl">
      <div className="max-w-2xl mx-auto text-center mb-10">
        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
          Reserva tu evaluación gratuita
        </h2>
        <p className="text-gray-600 mt-3">
          Completa el formulario y me pondré en contacto contigo para preparar un plan adaptado a ti.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl mx-auto">
        <input
          type="text"
          name="name"
          placeholder="Tu nombre"
          value={formData.name}
          onChange={handleChange}
          className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Tu correo"
          value={formData.email}
          onChange={handleChange}
          className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          required
        />
        <input
          type="number"
          name="age"
          placeholder="Tu edad"
          value={formData.age}
          onChange={handleChange}
          className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          required
        />
        <select
          name="goal"
          value={formData.goal}
          onChange={handleChange}
          className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          required
        >
          <option value="">¿Cuál es tu objetivo principal?</option>
          <option value="perder peso">Perder peso</option>
          <option value="ganar masa muscular">Ganar masa muscular</option>
          <option value="mejorar salud">Mejorar salud general</option>
          <option value="rendimiento">Mejorar rendimiento deportivo</option>
        </select>
        <select
          name="trainingFrequency"
          value={formData.trainingFrequency}
          onChange={handleChange}
          className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          required
        >
          <option value="">¿Cuántos días puedes entrenar por semana?</option>
          <option value="1-2">1-2 días</option>
          <option value="3-4">3-4 días</option>
          <option value="5+">5 o más días</option>
        </select>
        <textarea
          name="message"
          placeholder="Cuéntame si tienes alguna lesión, experiencia previa o preferencia (opcional)"
          value={formData.message}
          onChange={handleChange}
          className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-600"
        />

        <button
          type="submit"
          className="w-full px-6 py-4 rounded-xl bg-indigo-600 text-white font-semibold shadow-md hover:bg-indigo-700 transition disabled:opacity-50"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Enviando...' : 'Enviar'}
        </button>

        {status === 'success' && (
          <p className="text-green-700 bg-green-100 rounded-lg p-3 text-center">
            ✅ ¡Formulario enviado! Te contactaré pronto.
          </p>
        )}
        {status === 'error' && (
          <p className="text-red-700 bg-red-100 rounded-lg p-3 text-center">
            ❌ Hubo un error al enviar el formulario. Inténtalo de nuevo.
          </p>
        )}
      </form>
    </section>
  )
}
