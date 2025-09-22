const plans = [
  {title:'Básico', price:'49 €/mes', bullets:['Entrenos 3x/sem','Plan nutricional semanal','Check-in quincenal'], img:'/images/plan-basic.jpg'},
  {title:'Plus', price:'99 €/mes', bullets:['Entrenos 4x/sem','Plan adaptable','Check-in semanal + mensajería'], img:'/images/plan-plus.jpg'},
  {title:'Premium', price:'199 €/mes', bullets:['Sesión 1:1 semanal','Plan avanzado','Acceso prioritario'], img:'/images/plan-premium.jpg'},
]

export default function Packages(){
  return (
    <section id="planes" className="mt-12">
      <h2 className="text-2xl font-bold">Planes</h2>
      <div className="mt-4 grid gap-6 md:grid-cols-3">
        {plans.map(p=>(
          <div key={p.title} className="card">
            <img src={p.img} alt={p.title} className="rounded-lg mb-3" />
            <h3 className="font-bold">{p.title}</h3>
            <div className="text-xl font-extrabold text-accent mt-1">{p.price}</div>
            <ul className="mt-2 list-disc list-inside text-sm text-slate-600">
              {p.bullets.map((b,i)=>(<li key={i}>{b}</li>))}
            </ul>
            <div className="mt-3"><a className="btn btn-primary" href="#contacto">Empieza</a></div>
          </div>
        ))}
      </div>
    </section>
  )
}