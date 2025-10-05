import { ShieldCheck, Clock3, Scale } from 'lucide-react'

const items = [
  { icon: ShieldCheck, title: 'Confidencialidad absoluta', desc: 'Tratamiento profesional y reservado.' },
  { icon: Clock3, title: 'Respuesta ágil', desc: 'Priorizamos tiempos y claridad.' },
  { icon: Scale, title: 'Enfoque integral', desc: 'Laboral, civil y comercial.' },
]

export default function BandaDestacados() {
  return (
    <section className="relative py-14">
      <div
        className="absolute inset-0 -z-10 bg-center bg-cover bg-no-repeat grayscale"
        style={{ backgroundImage: "url('/sombra-de-la-justicia-balanzas-de-equilibrio.jpg')" }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-[color:var(--brand-primary)]/55 to-black/40" />
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">Destacados</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <div key={i} className="rounded-xl bg-white/90 border border-[color:var(--brand-gray-light)]/70 shadow-lg p-5 flex items-start gap-3 backdrop-blur-sm">
            <it.icon className="h-5 w-5 text-[color:var(--brand-secondary)] mt-0.5" />
            <div>
              <p className="font-semibold text-[color:var(--brand-primary)]">{it.title}</p>
              <p className="text-sm text-slate-700">{it.desc}</p>
            </div>
          </div>
        ))}
        </div>
      </div>
    </section>
  )
}


