import { Scale, BriefcaseBusiness, FileText } from 'lucide-react'

import Watermark from './Watermark'

export default function Servicios() {
  return (
    <section id="servicios" className="relative py-16 md:py-24 bg-brand.white">
      <Watermark />
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-semibold text-[color:var(--brand-primary)] tracking-tight">Servicios legales</h2>
        <p className="mt-2 text-slate-600">Asistencia integral en laboral, civil y comercial para cada necesidad.</p>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="reveal visible rounded-xl bg-brand.white p-6 shadow-lg border border-[color:var(--brand-gray-light)]/70 card-elevate">
            <div className="flex items-center gap-2 text-slate-900">
              <BriefcaseBusiness className="h-5 w-5" />
              <h3 className="font-semibold">Derecho Laboral</h3>
            </div>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Conflictos individuales y colectivos, despidos, indemnizaciones, acuerdos y representación ante organismos administrativos y judiciales. Defendemos derechos de trabajadores y asesoramos a empresas, con foco en soluciones ágiles y resultados medibles.
            </p>
          </div>

          <div className="reveal visible rounded-xl bg-brand.white p-6 shadow-lg border border-[color:var(--brand-gray-light)]/70 card-elevate">
            <div className="flex items-center gap-2 text-slate-900">
              <Scale className="h-5 w-5" />
              <h3 className="font-semibold">Derecho Civil</h3>
            </div>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Contratos, sucesiones, daños y perjuicios, familia y todo tipo de trámites civiles. Redacción y revisión contractual, mediaciones, litigios y estrategias preventivas para minimizar riesgos.
            </p>
          </div>

          <div className="reveal visible rounded-xl bg-brand.white p-6 shadow-lg border border-[color:var(--brand-gray-light)]/70 card-elevate">
            <div className="flex items-center gap-2 text-slate-900">
              <FileText className="h-5 w-5" />
              <h3 className="font-semibold">Derecho Comercial</h3>
            </div>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Constitución de sociedades, contratos comerciales, cobranzas y recupero de créditos, concursos y quiebras. Acompañamos a profesionales y pymes en decisiones clave y en controversias comerciales.
            </p>
          </div>
        </div>

        {/* Removed info box per request */}
      </div>
    </section>
  )
}


