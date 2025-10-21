import { CheckCircle2 } from 'lucide-react'

const bullets = [
  {
    title: 'Comunicación Directa y Transparente',
    description: 'Usted hablará directamente con el abogado a cargo de su caso. Creemos en una comunicación clara, sin tecnicismos innecesarios, para que siempre esté informado sobre cada avance y decisión estratégica.'
  },
  {
    title: 'Alta Especialización y Enfoque Humano',
    description: 'No somos un estudio generalista. Nuestra dedicación exclusiva a áreas clave del derecho nos permite ofrecer un conocimiento profundo y actualizado. Combinamos la excelencia técnica con la empatía que usted necesita.'
  },
  {
    title: 'Estrategia Personalizada y Honorarios Claros',
    description: 'Cada caso es único y merece una estrategia diseñada a medida. Analizamos cada detalle para trazar el camino más efectivo. Desde el inicio, le presentaremos una estructura de honorarios clara y predecible.'
  }
]

import Watermark from './Watermark'

export default function PorQueElegirnos() {
  return (
    <section id="por-que-elegirnos" className="relative py-16 md:py-24 bg-black">
      <Watermark />
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-semibold text-brand-accent tracking-tight">POR QUÉ ELEGIRNOS</h2>
        <p className="mt-2 text-white/80">Su Caso, Nuestra Prioridad. Su Confianza, Nuestro Compromiso.</p>
        <div className="mt-8 grid gap-6">
          {bullets.map((bullet, i) => (
            <div key={i} className={`reveal delay-${(i%3)+1} visible rounded-xl bg-brand-secondary p-4 sm:p-6 border border-brand-accent/30 shadow-lg card-elevate`}>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-brand-accent mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-brand-accent mb-2">{bullet.title}</h3>
                  <p className="text-white/90 leading-relaxed">{bullet.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


