const items = [
  {text:'Perdí 8 kg en 4 meses y ahora me siento con más energía.', who:'Ana, 34 — Diseñadora', img:'/images/testimonial-ana.jpg'},
  {text:'Subí 4 kg de masa magra y mejoré mi fuerza.', who:'Jorge, 29 — Ingeniero', img:'/images/testimonial-jorge.jpg'},
  {text:'Creé hábitos sostenibles gracias al seguimiento semanal.', who:'María, 41 — Ejecutiva', img:'/images/testimonial-maria.jpg'},
]

export default function Testimonials(){
  return (
    <section id="testimonios" className="mt-12">
      <h3 className="text-xl font-bold">Testimonios reales</h3>
      <div className="mt-4 grid gap-6 md:grid-cols-3">
        {items.map((t,i)=>(
          <div key={i} className="card">
            <img src={t.img} alt={t.who} className="rounded-lg mb-3" />
            <p className="text-slate-700">“{t.text}”</p>
            <div className="mt-3 font-bold">{t.who}</div>
          </div>
        ))}
      </div>
    </section>
  )
}