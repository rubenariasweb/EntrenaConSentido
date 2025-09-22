export default function Hero() {
  return (
    <section className="mt-8 grid gap-6 lg:grid-cols-2 items-center">
      <div>
        <h1 className="text-3xl font-extrabold">
          Recupera energía, pierde grasa y crea hábitos que duran — sin complicaciones.
        </h1>
        <p className="text-slate-600 mt-3">
          Planes personalizados de entrenamiento y nutrición para gente ocupada. Resultados medibles en 3–6 meses con seguimiento semanal.
        </p>
        <div className="mt-5 flex gap-3">
          <a href="#contacto" className="btn btn-primary">Reserva tu evaluación gratuita</a>
          <a href="#planes" className="btn border">Ver planes</a>
        </div>
      </div>
      {/* Imagen Hero */}
      <div>
        <img
          src="/images/hero.png"
          alt="Entrenador personal motivando en el gimnasio"
          className="rounded-2xl shadow-lg"
        />
      </div>
    </section>
  )
}