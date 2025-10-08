import { PhoneCall } from 'lucide-react'

export default function Hero() {
  return (
    <section id="inicio" className="relative pt-40 md:pt-48 pb-20 md:pb-28 min-h-[70vh] md:min-h-[80vh]">
      <div
        className="absolute inset-0 -z-10 bg-center bg-cover bg-no-repeat grayscale"
        style={{ backgroundImage: "url('/fachada-neoclasica-del-palacio-de-justicia-iluminada-por-la-noche-generada-por-ia.jpg')" }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-[color:var(--brand-primary)]/55 to-black/40" />
      <div className="container flex items-center">
        <div className="max-w-3xl reveal visible text-white">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Estudio Jurídico Mazzeo
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-white/90">
            Soluciones Legales Laborales, Civiles y Comerciales en CABA y GBA.
          </p>
          <p className="mt-1 text-base text-white/90">Primera consulta gratis.</p>
          <p className="mt-6 text-white/80 leading-relaxed">
            En el Estudio Jurídico Mazzeo, brindamos un servicio profesional, personalizado y confidencial. Ofrecemos asesoramiento claro y efectivo adaptado a su necesidad, trabajando con ética, responsabilidad y siempre priorizando sus intereses.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contacto" className="inline-flex items-center gap-2 rounded-xl bg-white text-[color:var(--brand-primary)] px-6 py-3 hover:bg-[color:var(--brand-gray-light)]/80 shadow-lg transition">
              <PhoneCall className="h-5 w-5" />
              Solicitar consulta
            </a>
            <a href="#servicios" className="inline-flex items-center rounded-xl border border-white/70 px-6 py-3 text-white hover:bg-white/10 shadow-sm transition">Ver servicios</a>
          </div>
        </div>
      </div>
    </section>
  )
}


