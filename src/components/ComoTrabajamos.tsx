import { ClipboardList, FileCheck2, Handshake, ShieldCheck } from 'lucide-react'

const steps = [
  {
    icon: ClipboardList,
    title: 'Consulta inicial (gratis) — Relevamos su situación y documentación clave.',
  },
  {
    icon: FileCheck2,
    title: 'Estrategia clara — Opciones legales, plazos y honorarios por escrito.',
  },
  {
    icon: Handshake,
    title: 'Gestión y seguimiento — Presentaciones, audiencias y negociaciones con informes periódicos.',
  },
  {
    icon: ShieldCheck,
    title: 'Cierre y prevención — Acciones finales y recomendaciones para evitar nuevos conflictos.',
  },
]

export default function ComoTrabajamos() {
  return (
    <section id="como-trabajamos" className="py-16 md:py-24 bg-[color:var(--brand-secondary)]">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">Cómo trabajamos</h2>
        <p className="mt-2 text-white/85">Proceso claro, comunicación constante y enfoque estratégico en resultados.</p>
        <ol className="mt-8 grid md:grid-cols-2 gap-6">
          {steps.map((s, i) => (
            <li key={i} className={`reveal delay-${(i%3)+1} visible flex items-start gap-4 rounded-xl border border-[color:var(--brand-gray-light)] p-5 bg-white shadow-lg card-elevate`}>
              <s.icon className="h-6 w-6 text-slate-900 shrink-0" />
              <p className="text-slate-700 leading-relaxed">{s.title}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}


