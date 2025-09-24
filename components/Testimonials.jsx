const items = [
  {
    text: "Perdí 8 kg en 4 meses y ahora tengo mucha más energía para jugar con mis hijos.",
    who: "Ana, 34",
  },
  {
    text: "Gané 4 kg de masa magra y me siento más fuerte en cada entrenamiento.",
    who: "Jorge, 29",
  },
  {
    text: "Por primera vez logré mantener mis hábitos por más de 6 meses sin sentirme restringida.",
    who: "María, 41",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonios" className="mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
          Historias de transformación
        </h2>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Resultados reales de clientes que confiaron en el proceso y lograron
          cambios duraderos.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition"
          >
            <span className="text-5xl text-indigo-600 font-serif leading-none mb-4">
              “
            </span>
            <p className="text-gray-700 text-lg italic"> {t.text} </p>
            <div className="mt-4 font-semibold text-gray-900">{t.who}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
