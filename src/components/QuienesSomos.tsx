export default function QuienesSomos() {
  return (
    <section id="quienes-somos" className="py-16 md:py-24 bg-[color:var(--brand-secondary)] text-white">
      <div className="container grid md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5 rounded-xl bg-white p-6 border border-[color:var(--brand-gray-light)] shadow-lg">
          <h2 className="text-2xl md:text-3xl font-semibold text-[color:var(--brand-primary)] tracking-tight">Quiénes somos</h2>
          <p className="mt-2 text-sm text-slate-600">Compromiso, ética y resultados para su tranquilidad.</p>
          <p className="mt-4 text-slate-700 leading-relaxed">
            En el Estudio Jurídico Mazzeo brindamos un servicio profesional, personalizado y confidencial.
          </p>
          <p className="mt-3 text-slate-700 leading-relaxed">
            Nuestro compromiso es asegurarle una estrategia profesional y efectiva a su caso, adaptándonos a su necesidad y siempre priorizando sus intereses.
          </p>
        </div>
        <div className="md:col-span-7 grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-white p-5 border border-[color:var(--brand-gray-light)] shadow-lg">
            <p className="font-semibold text-[color:var(--brand-primary)]">Nuestra misión</p>
            <p className="mt-2 text-slate-700 text-sm leading-relaxed">Soluciones efectivas orientadas a resultados y a la prevención de conflictos.</p>
          </div>
          <div className="rounded-xl bg-white p-5 border border-[color:var(--brand-gray-light)] shadow-lg">
            <p className="font-semibold text-[color:var(--brand-primary)]">Ámbito de actuación</p>
            <p className="mt-2 text-slate-700 text-sm leading-relaxed">CABA y Buenos Aires. También ofrecemos consultas online para mayor comodidad.</p>
          </div>
          <div className="rounded-xl bg-white p-5 border border-[color:var(--brand-gray-light)] shadow-lg">
            <p className="font-semibold text-[color:var(--brand-primary)]">Compromisos</p>
            <p className="mt-2 text-slate-700 text-sm leading-relaxed">Atención personalizada, confidencialidad y transparencia en costos y etapas del proceso.</p>
          </div>
          <div className="rounded-xl bg-white p-5 border border-[color:var(--brand-gray-light)] shadow-lg">
            <p className="font-semibold text-[color:var(--brand-primary)]">Especialización</p>
            <p className="mt-2 text-slate-700 text-sm leading-relaxed">Derecho laboral, civil y comercial, con estrategias a medida de cada caso.</p>
          </div>
        </div>
      </div>
    </section>
  )
}


