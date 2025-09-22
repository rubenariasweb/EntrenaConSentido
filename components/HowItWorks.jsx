const steps = [
  {title:'Evaluación', text:'Analizamos tus objetivos y estado actual.', img:'/images/how-eval.jpeg'},
  {title:'Plan personalizado', text:'Propuesta de entrenamiento y nutrición.', img:'/images/how-plan.jpeg'},
  {title:'Seguimiento', text:'Revisiones periódicas para ajustar el plan.', img:'/images/how-check.jpeg'},
  {title:'Ajustes', text:'Optimizamos tu rendimiento y resultados.', img:'/images/how-adjust.jpeg'},
]

export default function HowItWorks(){
  return (
    <section id="como-trabajo" className="mt-12">
      <h2 className="text-2xl font-bold mb-4">Cómo trabajo</h2>
      <div className="grid gap-6 md:grid-cols-4">
        {steps.map((s,i)=>(
          <div key={i} className="card">
            <img src={s.img} alt={s.title} className="rounded-lg mb-3" />
            <h3 className="font-bold">{s.title}</h3>
            <p className="text-slate-600 text-sm mt-1">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}