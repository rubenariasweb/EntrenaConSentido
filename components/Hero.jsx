export default function Hero() {
  return (
    <section className="mt-12">
   <div className="container grid gap-10 lg:grid-cols-2 items-center">

        {/* Texto */}
        <div className="space-y-6 max-w-xl">
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900">
            Recupera <span className="text-indigo-600">energía</span>, pierde{" "}
            <span className="text-indigo-600">grasa</span> y crea hábitos que duran —{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              sin complicaciones
            </span>.
          </h1>
          <p className="text-lg text-gray-600 max-w-lg">
            Planes personalizados de <strong>entrenamiento</strong> y <strong>nutrición</strong> para gente ocupada. 
            Resultados visibles en <span className="font-semibold">3–6 meses</span> con seguimiento semanal.
          </p>
          <div className="flex gap-4 pt-4">
            <a
              href="#contacto"
              className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-md hover:bg-indigo-700 transition"
            >
              Reserva tu evaluación gratuita
            </a>
            <a
              href="#planes"
              className="px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-medium hover:border-indigo-600 hover:text-indigo-600 transition"
            >
              Ver planes
            </a>
          </div>
        </div>

        {/* Imagen */}
        <div className="flex justify-center lg:justify-end">
          <img
            src="/images/hero.png"
            alt="Entrenador personal motivando en el gimnasio"
            className="rounded-3xl shadow-xl w-full max-w-md lg:max-w-lg"
          />
        </div>
      </div>
    </section>
  )
}
