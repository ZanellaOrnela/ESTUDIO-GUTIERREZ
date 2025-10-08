import { Facebook, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  const socialLinks = {
    facebook: '',
    instagram: '',
    linkedin: '',
  }
  return (
    <footer className="border-t border-[color:var(--brand-gray-light)] bg-brand.white">
      <div className="container py-10 text-sm text-slate-700">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <p className="text-lg font-semibold text-[color:var(--brand-primary)]">Estudio Jurídico Mazzeo</p>
            <p className="mt-2 text-slate-600">Soluciones legales en Derecho laboral, civil y comercial. CABA y Buenos Aires.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:justify-items-center">
            <nav className="flex flex-col gap-2">
              <a href="#inicio" className="hover:text-[color:var(--brand-primary)]">Inicio</a>
              <a href="#contacto" className="hover:text-[color:var(--brand-primary)]">Contacto</a>
            </nav>
          </div>
          {(socialLinks.facebook || socialLinks.instagram || socialLinks.linkedin) && (
            <div className="md:justify-self-end">
              <p className="font-medium text-[color:var(--brand-primary)]">Seguinos</p>
              <div className="mt-3 flex gap-3">
                {socialLinks.facebook && (
                  <a href={socialLinks.facebook} aria-label="Facebook" target="_blank" rel="noopener" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--brand-gray-light)] hover:bg-[color:var(--brand-gray-light)]/40 transition">
                    <Facebook className="h-4 w-4" />
                  </a>
                )}
                {socialLinks.instagram && (
                  <a href={socialLinks.instagram} aria-label="Instagram" target="_blank" rel="noopener" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--brand-gray-light)] hover:bg-[color:var(--brand-gray-light)]/40 transition">
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
                {socialLinks.linkedin && (
                  <a href={socialLinks.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--brand-gray-light)] hover:bg-[color:var(--brand-gray-light)]/40 transition">
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="mt-8 pt-6 border-t border-[color:var(--brand-gray-light)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-[color:var(--brand-primary)]/90">© {new Date().getFullYear()} Estudio Jurídico Mazzeo. Todos los derechos reservados.</p>
          <p className="text-slate-500">Atención Lunes a viernes - Buenos Aires/CABA</p>
        </div>
      </div>
    </footer>
  )
}


