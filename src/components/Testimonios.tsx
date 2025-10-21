import { Star } from 'lucide-react'

const testimonios = [
  {
    text: "En el momento más difícil de mi vida, la abogada Gutiérrez y su equipo me brindaron no solo una defensa legal impecable, sino también el apoyo y la calma que necesitaba. Su profesionalismo es excepcional.",
    author: "C.L., Cliente de Derecho de Familia"
  },
  {
    text: "Sufrí un despido injustificado y me sentía perdido. Me explicaron mis derechos con una claridad increíble y lucharon hasta conseguir la indemnización que me correspondía. Totalmente recomendables.",
    author: "J.P., Cliente de Derecho Laboral"
  },
  {
    text: "El profesionalismo y la seriedad con la que manejaron nuestro caso penal fue fundamental. Nos mantuvieron informados en todo momento y el resultado fue mucho mejor de lo que esperábamos. Eternamente agradecidos.",
    author: "Familia R.G., Cliente de Derecho Penal"
  }
]

export default function Testimonios() {
  return (
    <section id="testimonios" className="py-16 md:py-24 bg-gray-100">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-semibold text-brand-accent tracking-tight text-center">TESTIMONIOS</h2>
        <p className="mt-2 text-gray-700 text-center">La Experiencia de Nuestros Clientes es Nuestro Mejor Respaldo.</p>
        
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonios.map((testimonio, i) => (
            <div key={i} className={`reveal delay-${(i%3)+1} visible rounded-xl bg-white p-4 sm:p-6 border border-brand-accent/30 shadow-lg card-elevate`}>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, starIndex) => (
                  <Star key={starIndex} className="h-4 w-4 text-brand-accent fill-current" />
                ))}
              </div>
              <blockquote className="text-gray-700 leading-relaxed mb-4">
                "{testimonio.text}"
              </blockquote>
              <cite className="text-sm font-semibold text-brand-accent not-italic">
                {testimonio.author}
              </cite>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-lg font-semibold text-brand-accent">
            Más de 100 familias y personas confían en nuestra gestión legal cada año.
          </p>
        </div>
      </div>
    </section>
  )
}

