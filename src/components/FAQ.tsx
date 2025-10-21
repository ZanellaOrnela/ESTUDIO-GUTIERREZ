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
    <section id="faq" className="py-16 md:py-24 bg-gray-100 text-black">
      <div className="container">
        {/* Header centrado */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-accent tracking-tight mb-4">Preguntas frecuentes</h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">Consultas habituales sobre alcance, honorarios y documentación necesaria.</p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-brand-accent/20 overflow-hidden">
            {faqs.map((faq, i) => (
              <div key={i} className={`border-b border-gray-200 last:border-b-0 ${open === i ? 'bg-brand-accent/5' : ''}`}>
                <button
                  className="w-full p-4 sm:p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="font-semibold text-gray-900 text-base sm:text-lg pr-4">{faq.q}</span>
                  <div className={`w-8 h-8 rounded-full bg-brand-accent/20 flex items-center justify-center transition-transform ${open === i ? 'rotate-180' : ''}`}>
                    <span className="text-brand-accent font-bold">⌄</span>
                  </div>
                </button>
                {open === i && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


