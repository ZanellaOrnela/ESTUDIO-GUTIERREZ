"use client"
import { useState } from 'react'

const faqs = [
  {
    q: '¿La primera consulta es gratuita?',
    a: 'Sí. Para conocer su caso, estimar viabilidad y proponer un plan de acción.',
  },
  {
    q: '¿Trabajan únicamente en CABA?',
    a: 'Atendemos en Ciudad de Buenos Aires y Buenos Aires. También ofrecemos consultas online.',
  },
  {
    q: '¿Cómo se pactan los honorarios?',
    a: 'Siempre por escrito, según la complejidad del asunto y normativa vigente. Priorizamos previsibilidad y transparencia.',
  },
  {
    q: '¿Qué documentación debo llevar?',
    a: ' DNI, contratos, telegramas, correos relevantes, comprobantes, informes médicos o pericias (si aplica) y cualquier material relacionado con el caso.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="py-16 md:py-24 bg-[color:var(--brand-secondary)] text-white">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">Preguntas frecuentes</h2>
        <p className="mt-2 text-white/85">Consultas habituales sobre alcance, honorarios y documentación necesaria.</p>
        <div className="mt-6 divide-y divide-white/20 border border-white/25 rounded-xl shadow-lg bg-white/0 reveal visible">
          {faqs.map((f, i) => (
            <details key={i} className="group" open={open === i} onClick={(e) => {
              e.preventDefault()
              setOpen(open === i ? null : i)
            }}>
              <summary className="cursor-pointer select-none list-none p-4 flex items-center justify-between">
                <span className="font-medium text-white">{f.q}</span>
                <span className="ml-4 text-white/70 group-open:rotate-180 transition">⌄</span>
              </summary>
              <div className="px-4 pb-4 text-white/90 leading-relaxed">
                {f.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}


