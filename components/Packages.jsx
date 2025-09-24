const plans = [
  {
    title: "Básico",
    price: "49 €/mes",
    bullets: [
      "Entrenos 3x/sem",
      "Plan nutricional semanal",
      "Check-in quincenal",
    ],
  },
  {
    title: "Plus",
    price: "99 €/mes",
    bullets: [
      "Entrenos 4x/sem",
      "Plan adaptable",
      "Check-in semanal + mensajería",
    ],
    featured: true, // marcar plan recomendado
  },
  {
    title: "Premium",
    price: "199 €/mes",
    bullets: ["Sesión 1:1 semanal", "Plan avanzado", "Acceso prioritario"],
  },
]

export default function Packages() {
  return (
    <section id="planes" className="mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
          Elige el plan que se adapta a ti
        </h2>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Planes flexibles según tu nivel de compromiso y objetivos. Sin
          permanencia, cancela cuando quieras.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.title}
            className={`rounded-2xl shadow-md p-8 flex flex-col ${
              p.featured
                ? "border-2 border-indigo-600 bg-indigo-50 scale-105"
                : "bg-white"
            }`}
          >
            <h3
              className={`text-2xl font-extrabold text-center ${
                p.featured ? "text-indigo-700" : "text-gray-900"
              }`}
            >
              {p.title}
            </h3>
            <div
              className={`text-3xl font-bold mt-2 text-center ${
                p.featured ? "text-indigo-700" : "text-gray-800"
              }`}
            >
              {p.price}
            </div>

            <ul className="mt-6 space-y-3 text-gray-700 flex-1">
              {p.bullets.map((b, i) => (
                <li key={i} className="flex items-center gap-2">
                  <svg
                    className={`w-5 h-5 ${
                      p.featured ? "text-indigo-600" : "text-gray-400"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-6 text-center">
              <a
                href="#contacto"
                className={`px-6 py-3 rounded-xl font-semibold shadow transition ${
                  p.featured
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                }`}
              >
                Empieza ahora
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
