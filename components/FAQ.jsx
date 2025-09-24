const faqs = [
  {
    q: "¿Cuánto tiempo para ver resultados?",
    a: "Normalmente 6–12 semanas con constancia. Resultados individuales varían.",
  },
  {
    q: "¿Necesito equipo?",
    a: "Ofrezco variantes para casa y gimnasio.",
  },
  {
    q: "¿Compromiso mínimo?",
    a: "Recomendamos 3 meses.",
  },
  {
    q: "¿Condiciones médicas?",
    a: "Consulta con tu médico. No ofrecemos tratamientos médicos.",
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="mt-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
          ¿Tienes dudas? Aquí tienes respuestas
        </h2>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Estas son algunas de las preguntas más comunes que me hacen mis
          clientes antes de empezar.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((f, i) => (
          <details
            key={i}
            className="group bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition"
          >
            <summary className="flex justify-between items-center cursor-pointer font-semibold text-gray-900">
              {f.q}
              <span className="ml-2 transition-transform group-open:rotate-180">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </summary>
            <div className="mt-3 text-gray-600">{f.a}</div>
          </details>
        ))}
      </div>
    </section>
  )
}
