export default function Footer(){
  return (
    <footer className="mt-16 bg-white py-6 border-t">
      <div className="container flex flex-col md:flex-row items-center justify-between">
        <div>
          <div className="font-bold">EntrenaConSentido</div>
          <div className="text-sm text-slate-500">Coaching nutricional & entrenamiento • [Ciudad]</div>
        </div>
        <div className="text-sm text-slate-600 mt-3 md:mt-0">
          <div>hola@entrenaconsentido.example</div>
          <div>+34 600 000 000</div>
        </div>
      </div>
      <div className="text-center text-xs text-slate-400 mt-4">© {new Date().getFullYear()} EntrenaConSentido.</div>
    </footer>
  )
}
