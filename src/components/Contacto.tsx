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
    <section id="contacto" className="relative py-16 md:py-24 bg-white">
      <Watermark />
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-semibold text-[color:var(--brand-primary)] tracking-tight">Contacto y ubicaciones</h2>
        <p className="mt-2 text-slate-700">Estamos en CABA y Buenos Aires. También atendemos consultas online.</p>

        <div className="mt-6 grid md:grid-cols-2 gap-8 items-stretch">
          <div>
            <ul className="space-y-3 text-slate-700">
              <li className="flex items-center gap-2"><Phone className="h-5 w-5 text-[color:var(--brand-primary)]" /> WhatsApp/Cel: +54 9 11 4493-8686</li>
              <li className="flex items-center gap-2"><Mail className="h-5 w-5 text-[color:var(--brand-primary)]" /> Email: estudiojuridicomazzeo@yahoo.com.ar</li>
              <li className="text-slate-700"> Atención: de Lunes a Viernes de 09,00hs. a 19,00hs. - Buenos Aires / CABA</li>
            </ul>

            <p className="mt-6 text-slate-600 text-sm leading-relaxed">
              Al enviar su consulta, acepta el tratamiento confidencial de sus datos y recibir nuestra respuesta por los medios indicados.
            </p>

            <div className="mt-6 rounded-xl overflow-hidden border border-[color:var(--brand-gray-light)] shadow-sm">
              <div className="w-full h-[220px] md:h-[300px]">
                <iframe
                  title="Mapa - CABA"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13127.222170940537!2d-58.395!3d-34.6037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccacc3f6c5f2f%3A0x5b0b3b75f1b!2sBuenos%20Aires%2C%20CABA!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar"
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
          }} className="reveal visible rounded-xl bg-white p-6 md:p-7 shadow-xl border border-[color:var(--brand-gray-light)] self-stretch">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-700">Nombre y apellido</label>
                <input required name="Nombre y apellido" placeholder="Nombre y apellido" autoComplete="name" className="mt-1 rounded-xl border-[color:var(--brand-gray-light)] bg-white shadow-sm focus:border-[color:var(--brand-secondary)] focus:ring-[color:var(--brand-secondary)] px-3 py-2" />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-700">Teléfono / WhatsApp</label>
                <input required name="Teléfono / WhatsApp" placeholder="Teléfono / WhatsApp" autoComplete="tel" className="mt-1 rounded-xl border-[color:var(--brand-gray-light)] bg-white shadow-sm focus:border-[color:var(--brand-secondary)] focus:ring-[color:var(--brand-secondary)] px-3 py-2" />
              </div>
              <div className="flex flex-col md:col-span-2">
                <label className="text-sm font-medium text-slate-700">Área de consulta (Laboral / Civil / Comercial)</label>
                <input name="Área de consulta" placeholder="Área de consulta (Laboral / Civil / Comercial)" className="mt-1 rounded-xl border-[color:var(--brand-gray-light)] bg-white shadow-sm focus:border-[color:var(--brand-secondary)] focus:ring-[color:var(--brand-secondary)] px-3 py-2" />
              </div>
              <div className="flex flex-col md:col-span-2">
                <label className="text-sm font-medium text-slate-700">Mensaje (resumen)</label>
                <textarea name="Mensaje" placeholder="Mensaje (resumen)" rows={5} className="mt-1 rounded-xl border-[color:var(--brand-gray-light)] bg-white shadow-sm focus:border-[color:var(--brand-secondary)] focus:ring-[color:var(--brand-secondary)] px-3 py-2" />
              </div>
            </div>
            <button type="submit" className="mt-6 inline-flex items-center justify-center rounded-xl bg-[color:var(--brand-primary)] text-white px-6 py-3 hover:bg-[color:var(--brand-secondary)] shadow-lg transition w-full md:w-auto">
              Enviar consulta
            </button>
            <div className="mt-4 text-center">
              <p className="text-sm font-semibold text-[color:var(--brand-primary)]">Estudio Jurídico Mazzeo</p>
              <p className="text-xs text-slate-600">Soluciones legales en Derecho laboral, civil y comercial. CABA y Buenos Aires.</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}


