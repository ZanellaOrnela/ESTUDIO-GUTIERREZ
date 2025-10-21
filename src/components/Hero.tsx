import { PhoneCall } from 'lucide-react'

export default function Hero() {
  return (
    <section id="inicio" className="relative pt-32 sm:pt-40 md:pt-48 pb-16 sm:pb-20 md:pb-28 min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh]">
      <div
        className="absolute inset-0 -z-10 bg-center bg-cover bg-no-repeat grayscale"
        style={{ backgroundImage: "url('https://grupoclarin-la-voz-prod.web.arc-cdn.net/resizer/v2/XDOOK4EHQBHSFHHWODARSO5FPE.JPG?auth=8848546a3bb8cce9aaae1e77fb11015c611db0a06cd60d35e781702f9408329f&width=980&height=640&smart=true&quality=75')" }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-black/70 via-black/50 to-black/80" />
      
      <div className="container px-4 sm:px-6">
        <div className="flex items-center justify-center">
          <div className="max-w-4xl reveal visible text-white text-center">
            <div className="inline-flex items-center gap-2 bg-brand-accent/20 backdrop-blur-sm rounded-full px-3 py-2 mb-4 sm:mb-6 border border-brand-accent/30">
              <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse"></div>
              <span className="text-brand-accent text-xs sm:text-sm font-medium">Disponible para consultas</span>
            </div>
            
            <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight">
              Estudio Jurídico <span className="text-brand-accent">Gutiérrez Martínez</span> & Asociados
            </h1>
            
            <p className="mt-4 sm:mt-6 text-lg sm:text-xl md:text-2xl text-brand-accent font-semibold leading-relaxed">
              Defensa Legal Comprometida y Humana: Su Tranquilidad es Nuestra Causa.
            </p>
            
            <p className="mt-4 sm:mt-6 text-white/90 leading-relaxed text-base sm:text-lg max-w-3xl mx-auto px-4">
              Nuestro trabajo no es solo ejercer el derecho, sino honrarlo: defendemos a las personas, protegemos sus derechos y buscamos justicia con sensibilidad y compromiso.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4">
              <a href="#contacto" className="group inline-flex items-center gap-2 sm:gap-3 rounded-xl bg-brand-accent text-black px-6 py-3 sm:px-8 sm:py-4 hover:bg-brand-accent-light shadow-xl transition-all duration-300 transform hover:scale-105 w-full sm:w-auto text-center justify-center">
                <PhoneCall className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="font-semibold text-sm sm:text-base">Consulta Inmediata</span>
              </a>
              <a href="#servicios" className="group inline-flex items-center rounded-xl border-2 border-white/30 px-6 py-3 sm:px-8 sm:py-4 text-white hover:bg-white/10 hover:border-brand-accent transition-all duration-300 backdrop-blur-sm w-full sm:w-auto text-center justify-center">
                <span className="font-semibold text-sm sm:text-base">Ver servicios</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


