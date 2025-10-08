import { CheckCircle2 } from 'lucide-react'

const bullets = [
  'Experiencia en laboral, civil y comercial en CABA y Buenos Aires.',
  'Atención personalizada y confidencialidad absoluta.',
  'Comunicación clara: sin tecnicismos innecesarios.',
  'Transparencia en costos y etapas del proceso.',
  'Compromiso real con los resultados del cliente.',
]

import Watermark from './Watermark'

export default function PorQueElegirnos() {
  return (
    <section id="por-que-elegirnos" className="relative py-16 md:py-24 bg-brand.white">
      <Watermark />
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-semibold text-[color:var(--brand-primary)] tracking-tight">Por qué elegirnos</h2>
        <p className="mt-2 text-slate-600">Tenemos la estrategia legal para transformar su problema en solución y su preocupación en tranquilidad.</p>
        <ul className="mt-8 grid md:grid-cols-2 gap-4">
          {bullets.map((b, i) => (
            <li key={i} className={`reveal delay-${(i%3)+1} visible flex items-start gap-3 rounded-xl bg-white p-4 border border-[color:var(--brand-gray-light)] shadow-lg card-elevate`}>
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
              <span className="text-slate-700">{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}


