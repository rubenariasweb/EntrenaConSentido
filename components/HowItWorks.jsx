const steps = [
  {
    title: "Evaluación",
    text: "Analizamos tus objetivos y estado actual.",
    img: "/images/how-eval.jpeg",
  },
  {
    title: "Plan personalizado",
    text: "Propuesta de entrenamiento y nutrición.",
    img: "/images/how-plan.jpeg",
  },
  {
    title: "Seguimiento",
    text: "Revisiones periódicas para ajustar el plan.",
    img: "/images/how-check.jpeg",
  },
  {
    title: "Ajustes",
    text: "Optimizamos tu rendimiento y resultados.",
    img: "/images/how-adjust.jpeg",
  },
]

export default function HowItWorks() {
  return (
    <section id="como-trabajo" className="mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
          Un proceso claro para lograr resultados
        </h2>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Paso a paso, desde la primera evaluación hasta la optimización de tus
          resultados, siempre con seguimiento cercano.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-4">
        {steps.map((s, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center relative"
          >
            <div className="w-12 h-12 flex items-center justify-center bg-indigo-600 text-white font-bold rounded-full absolute -top-6 shadow-lg">
              {i + 1}
            </div>
            <img
              src={s.img}
              alt={s.title}
              className="w-24 h-24 object-cover rounded-xl mb-4 mt-4 shadow"
            />
            <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
            <p className="text-gray-600 mt-2 text-sm">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
