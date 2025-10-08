"use client"
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'

const nav = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#quienes-somos', label: 'Quiénes somos' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#como-trabajamos', label: 'Cómo trabajamos' },
  { href: '#por-que-elegirnos', label: 'Por qué elegirnos' },
  { href: '#faq', label: 'Preguntas frecuentes' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition ${scrolled ? 'bg-brand.white/85 shadow-md backdrop-blur' : 'bg-transparent'}`}>
      <div className="container flex items-center justify-between py-3">
        {/* Menú desplegable */}
        <div className="relative">
          <button 
            className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <span className="text-sm">Menú</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {/* Dropdown menu */}
          {dropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-64 bg-white/95 backdrop-blur rounded-lg shadow-lg border border-white/20 z-50">
              <div className="py-2">
                {nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2 text-slate-700 hover:bg-[color:var(--brand-primary)]/10 hover:text-[color:var(--brand-primary)] transition-colors"
                    onClick={() => setDropdownOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Logo y nombre centrados */}
        <Link href="#inicio" className="flex items-center gap-3">
          <Image
            src="/ChatGPT Image Oct 5, 2025, 03_05_30 PM.png"
            alt="Logo Estudio Jurídico Mazzeo"
            width={120}
            height={120}
            priority
            className="h-30 w-30 rounded-full object-contain"
          />
          <span className={`font-semibold tracking-tight text-white text-sm md:text-base`}>Estudio Jurídico Mazzeo</span>
        </Link>
        
        {/* Botón de contacto */}
        <div className="flex items-center gap-2">
          <a href="#contacto" className="inline-flex items-center rounded-xl bg-[color:var(--brand-primary)] text-white px-4 py-2 text-sm hover:bg-[color:var(--brand-secondary)] shadow-lg transition">Contacto</a>
        </div>
      </div>
    </header>
  )
}


