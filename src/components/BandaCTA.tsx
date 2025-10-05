import { ArrowRight } from 'lucide-react'

export default function BandaCTA() {
  return (
    <section className="relative py-14 text-white">
      <div
        className="absolute inset-0 -z-10 bg-center bg-cover bg-no-repeat grayscale"
        style={{ backgroundImage: "url('/empresario-leyendo-contrato.jpg')" }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-[color:var(--brand-primary)]/55 to-black/40" />
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold">¿Necesita orientación legal ahora?</h2>
          <p className="mt-2 text-white/80">Primera consulta gratis para evaluar viabilidad y próximos pasos.</p>
        </div>
        <a href="#contacto" className="inline-flex items-center gap-2 rounded-xl bg-white text-[color:var(--brand-primary)] px-5 py-2.5 hover:bg-[color:var(--brand-gray-light)]/70 transition shadow-lg">
          Solicitar consulta <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}


