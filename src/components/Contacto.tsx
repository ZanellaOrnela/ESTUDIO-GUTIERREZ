"use client"
import { Mail, Phone } from 'lucide-react'

function buildWhatsAppUrl(form: HTMLFormElement) {
  const name = (form.elements.namedItem('Nombre y apellido') as HTMLInputElement)?.value?.trim() || ''
  const phone = (form.elements.namedItem('Teléfono / WhatsApp') as HTMLInputElement)?.value?.trim() || ''
  const area = (form.elements.namedItem('Área de consulta') as HTMLInputElement)?.value?.trim() || ''
  const msg = (form.elements.namedItem('Mensaje') as HTMLTextAreaElement)?.value?.trim() || ''
  const lines = [
    `Hola, soy ${name}.`,
    area ? `Mi consulta es sobre ${area}.` : '',
    msg ? msg : '',
    phone ? `Mi teléfono: ${phone}.` : '',
    'Gracias.'
  ].filter(Boolean)
  const text = encodeURIComponent(lines.join('\n'))
  const phoneE164 = '5491144938686' // +54 9 11 4493-8686
  return `https://wa.me/${phoneE164}?text=${text}`
}

import Watermark from './Watermark'

export default function Contacto() {
  return (
    <section id="contacto" className="relative py-16 md:py-24 bg-black">
      <div
        className="absolute inset-0 -z-10 bg-center bg-cover bg-no-repeat grayscale"
        style={{ backgroundImage: "url('/empresario-leyendo-contrato.jpg')" }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-black/70 via-black/50 to-black/80" />
      <Watermark />
      <div className="container">
        {/* Header centrado */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-accent tracking-tight mb-4">CONTACTO</h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">Dé el Primer Paso Hacia su Tranquilidad. Hablemos Hoy.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div>
            <p className="text-white/90 mb-6">
              Complete el siguiente formulario o contáctenos por WhatsApp. Analizaremos su caso con absoluta confidencialidad y nos comunicaremos a la brevedad para coordinar una consulta.
            </p>
            <ul className="space-y-3 text-white/90">
              <li className="flex items-center gap-2"><Phone className="h-5 w-5 text-brand-accent" /> WhatsApp: +54 9 3518 56-3278</li>
              <li className="flex items-center gap-2"><Mail className="h-5 w-5 text-brand-accent" /> Email: ab.lucianamgutierrez@gmail.com</li>
              <li className="text-white/90">Dirección: Humberto Primo 630 Piso 8, Capitalinas, Córdoba</li>
              <li className="text-white/90">Atención presencial con cita previa.</li>
            </ul>

            <p className="mt-6 text-white/70 text-sm leading-relaxed">
              Al enviar su consulta, acepta el tratamiento confidencial de sus datos y recibir nuestra respuesta por los medios indicados.
            </p>

            <div className="mt-6 rounded-xl overflow-hidden border border-brand-accent/30 shadow-sm">
              <div className="w-full h-[220px] md:h-[300px]">
                <iframe
                  title="Mapa - Humberto Primo 630, Córdoba"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.123456789!2d-64.1881!3d-31.4201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432a29b3b3b3b3b%3A0x1234567890abcdef!2sHumberto%20Primo%20630%2C%20X5000%20C%C3%B3rdoba!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar"
                  width="600"
                  height="450"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          <form onSubmit={(e) => {
            e.preventDefault()
            const form = e.currentTarget as HTMLFormElement
            const url = buildWhatsAppUrl(form)
            window.open(url, '_blank')
          }} className="reveal visible rounded-xl bg-brand-secondary p-6 md:p-7 shadow-xl border border-brand-accent/30 self-stretch">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="flex flex-col">
                <label className="text-sm font-medium text-white/90">Nombre y apellido</label>
                <input required name="Nombre y apellido" placeholder="Nombre y apellido" autoComplete="name" className="mt-1 rounded-xl border-brand-accent/30 bg-black text-white shadow-sm focus:border-brand-accent focus:ring-brand-accent px-3 py-2" />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium text-white/90">Teléfono / WhatsApp</label>
                <input required name="Teléfono / WhatsApp" placeholder="Teléfono / WhatsApp" autoComplete="tel" className="mt-1 rounded-xl border-brand-accent/30 bg-black text-white shadow-sm focus:border-brand-accent focus:ring-brand-accent px-3 py-2" />
              </div>
              <div className="flex flex-col md:col-span-2">
                <label className="text-sm font-medium text-white/90">Área de consulta (Laboral / Civil / Comercial)</label>
                <input name="Área de consulta" placeholder="Área de consulta (Laboral / Civil / Comercial)" className="mt-1 rounded-xl border-brand-accent/30 bg-black text-white shadow-sm focus:border-brand-accent focus:ring-brand-accent px-3 py-2" />
              </div>
              <div className="flex flex-col md:col-span-2">
                <label className="text-sm font-medium text-white/90">Mensaje (resumen)</label>
                <textarea name="Mensaje" placeholder="Mensaje (resumen)" rows={5} className="mt-1 rounded-xl border-brand-accent/30 bg-black text-white shadow-sm focus:border-brand-accent focus:ring-brand-accent px-3 py-2" />
              </div>
            </div>
            <button type="submit" className="mt-6 inline-flex items-center justify-center rounded-xl bg-brand-accent text-black px-6 py-3 hover:bg-brand-accent-light shadow-lg transition w-full md:w-auto">
              Enviar consulta
            </button>
            <div className="mt-4 text-center">
              <p className="text-sm font-semibold text-brand-accent">Estudio Jurídico Gutiérrez Martínez & Asociados</p>
              <p className="text-xs text-white/70">Soluciones legales especializadas. Córdoba, Argentina.</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}


