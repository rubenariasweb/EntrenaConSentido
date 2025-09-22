const faqs = [
  {q:'¿Cuánto tiempo para ver resultados?', a:'Normalmente 6–12 semanas con constancia. Resultados individuales varían.'},
  {q:'¿Necesito equipo?', a:'Ofrezco variantes para casa y gimnasio.'},
  {q:'¿Compromiso mínimo?', a:'Recomendamos 3 meses.'},
  {q:'¿Condiciones médicas?', a:'Consulta con tu médico. No ofrecemos tratamientos médicos.'},
]
export default function FAQ(){
  return (
    <section id="faq" className="mt-12">
      <h3 className="text-xl font-bold">Preguntas frecuentes</h3>
      <div className="mt-3 space-y-2">
        {faqs.map((f,i)=>(
          <details key={i} className="card">
            <summary className="font-semibold">{f.q}</summary>
            <div className="mt-2 text-slate-600">{f.a}</div>
          </details>
        ))}
      </div>
    </section>
  )
}