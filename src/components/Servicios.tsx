import { Scale, BriefcaseBusiness, FileText, Heart } from 'lucide-react'

import Watermark from './Watermark'

export default function Servicios() {
  return (
    <section id="servicios" className="relative py-16 md:py-24 bg-brand-accent">
      <Watermark />
      <div className="container">
        {/* Header centrado */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black tracking-tight mb-4">ÁREAS DE PRÁCTICA</h2>
          <p className="text-lg text-black/80 max-w-3xl mx-auto">Soluciones Legales Especializadas para Proteger lo que Más le Importa.</p>
        </div>

        {/* Grid de servicios */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="reveal visible bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-black/10 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center">
                <BriefcaseBusiness className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-black">Derecho Penal</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Defendemos sus derechos y su libertad con estrategias procesales rigurosas. Le asistimos en cada etapa del proceso penal, garantizando una representación justa y comprometida para proteger su integridad.
            </p>
          </div>

          <div className="reveal visible bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-black/10 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center">
                <Scale className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-black">Violencia Familiar</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Actuamos con la urgencia y sensibilidad que estos casos requieren. Gestionamos medidas de protección, exclusión del hogar y todo lo necesario para resguardar su seguridad y la de su familia de forma inmediata.
            </p>
          </div>

          <div className="reveal visible bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-black/10 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center">
                <Heart className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-black">Derecho Sucesorio</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Protegemos el patrimonio y la voluntad de sus seres queridos. Le guiamos en procesos de declaratoria de herederos, testamentos y adjudicación de bienes, buscando siempre evitar conflictos y agilizar los trámites.
            </p>
          </div>

          <div className="reveal visible bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-black/10 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center">
                <FileText className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-black">Derecho de Familia</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Abordamos divorcios, régimen de comunicación, cuotas alimentarias y responsabilidad parental con un enfoque conciliador pero firme, priorizando siempre el bienestar de los menores y la equidad entre las partes.
            </p>
          </div>
          
          <div className="reveal visible bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-black/10 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center">
                <BriefcaseBusiness className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-black">Derecho Laboral</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Defendemos los derechos del trabajador. Desde despidos injustificados hasta reclamos por condiciones laborales, trabajamos para que reciba la indemnización y el trato justo que le corresponde por ley.
            </p>
          </div>
          
          <div className="reveal visible bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-black/10 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center">
                <Scale className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-black">Amparos</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Somos su herramienta más eficaz contra los actos arbitrarios de la autoridad o de particulares que vulneren sus derechos constitucionales. Actuamos con celeridad para restablecer sus garantías fundamentales.
            </p>
          </div>
        </div>
        
        {/* Botón de acción */}
        <div className="mt-12 text-center">
          <a href="#contacto" className="group inline-flex items-center gap-3 rounded-2xl bg-black text-white px-8 py-4 hover:bg-gray-800 shadow-xl transition-all duration-300 transform hover:scale-105">
            <span className="font-semibold">Ver todos los servicios</span>
            <div className="w-2 h-2 bg-white rounded-full group-hover:translate-x-1 transition-transform"></div>
          </a>
        </div>
      </div>
    </section>
  )
}


