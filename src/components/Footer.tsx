import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const socialLinks = {
    facebook: '',
    instagram: '',
    linkedin: 'https://linkedin.com/in/abogada-luciana-gutierrez-a44706219',
  }
  
  return (
    <footer className="border-t border-brand-accent/30 bg-black">
      <div className="container py-12 text-sm text-white/80">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Información del estudio */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-brand-accent mb-4">Estudio Jurídico Gutiérrez Martínez & Asociados</h3>
            <p className="text-white/80 mb-4">Soluciones legales especializadas con enfoque humano y profesional. Defendemos sus derechos con integridad y excelencia.</p>
            
            {/* Información de contacto */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-accent" />
                <span>Humberto Primo 630 Piso 8, Capitalinas, Córdoba</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-accent" />
                <span>WhatsApp: +54 9 3518 56-3278</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-accent" />
                <span>ab.lucianamgutierrez@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Navegación */}
          <div>
            <h4 className="font-semibold text-brand-accent mb-4">Navegación</h4>
            <nav className="flex flex-col gap-2">
              <a href="#quienes-somos" className="hover:text-brand-accent transition-colors">Quiénes Somos</a>
              <a href="#servicios" className="hover:text-brand-accent transition-colors">Servicios</a>
              <a href="#por-que-elegirnos" className="hover:text-brand-accent transition-colors">Por Qué Elegirnos</a>
              <a href="#testimonios" className="hover:text-brand-accent transition-colors">Testimonios</a>
              <a href="#faq" className="hover:text-brand-accent transition-colors">Preguntas Frecuentes</a>
              <a href="#contacto" className="hover:text-brand-accent transition-colors">Contacto</a>
            </nav>
          </div>

          {/* Redes sociales */}
          <div>
            <h4 className="font-semibold text-brand-accent mb-4">Síguenos</h4>
            <div className="flex gap-3">
              {socialLinks.linkedin && (
                <a 
                  href={socialLinks.linkedin} 
                  aria-label="LinkedIn" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-accent/30 hover:bg-brand-accent/20 hover:border-brand-accent transition-all duration-300"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
              {socialLinks.facebook && (
                <a 
                  href={socialLinks.facebook} 
                  aria-label="Facebook" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-accent/30 hover:bg-brand-accent/20 hover:border-brand-accent transition-all duration-300"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              )}
              {socialLinks.instagram && (
                <a 
                  href={socialLinks.instagram} 
                  aria-label="Instagram" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-accent/30 hover:bg-brand-accent/20 hover:border-brand-accent transition-all duration-300"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              )}
            </div>
            <p className="mt-4 text-xs text-white/60">
              Atención presencial con cita previa
            </p>
          </div>
        </div>

        {/* Línea divisoria y copyright */}
        <div className="mt-8 pt-6 border-t border-brand-accent/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-brand-accent/90">© 2025 Estudio Jurídico Gutiérrez Martínez & Asociados. Todos los derechos reservados.</p>
          <p className="text-white/60">Córdoba, Argentina</p>
        </div>
      </div>
    </footer>
  )
}


