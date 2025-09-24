const benefits = [
  {
    title: "Entrena donde quieras",
    text: "Rutinas para casa o gimnasio, adaptadas a tu nivel.",
    img: "/images/benefit-homegym.png",
  },
  {
    title: "Nutrición flexible",
    text: "Planes realistas sin prohibiciones extremas.",
    img: "/images/benefit-nutrition.jpeg",
  },
  {
    title: "Acompañamiento real",
    text: "Seguimiento constante y ajustes personalizados.",
    img: "/images/benefit-coach.jpeg",
  },
]

export default function Benefits() {
  return (
    <section id="beneficios" className="mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
          ¿Por qué elegir este método?
        </h2>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          No son promesas vacías: son beneficios reales que vas a experimentar
          en tu día a día.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {benefits.map((b, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition flex flex-col items-center text-center"
          >
            <img
              src={b.img}
              alt={b.title}
              className="w-20 h-20 object-cover rounded-full shadow mb-5"
            />
            <h3 className="text-lg font-semibold text-gray-900">{b.title}</h3>
            <p className="text-gray-600 mt-2">{b.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
