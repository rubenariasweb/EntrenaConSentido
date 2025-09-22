const benefits = [
  {title:'Entrena donde quieras', text:'Rutinas para casa o gimnasio, adaptadas a tu nivel.', img:'/images/benefit-homegym.png'},
  {title:'Nutrición flexible', text:'Planes realistas sin prohibiciones extremas.', img:'/images/benefit-nutrition.jpeg'},
  {title:'Acompañamiento real', text:'Seguimiento constante y ajustes personalizados.', img:'/images/benefit-coach.jpeg'},
]

export default function Benefits(){
  return (
    <section id="beneficios" className="mt-12">
      <h2 className="text-2xl font-bold mb-4">Beneficios</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {benefits.map((b,i)=>(
          <div key={i} className="card">
            <img src={b.img} alt={b.title} className="rounded-lg mb-3" />
            <h3 className="font-bold">{b.title}</h3>
            <p className="text-slate-600 text-sm mt-1">{b.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}