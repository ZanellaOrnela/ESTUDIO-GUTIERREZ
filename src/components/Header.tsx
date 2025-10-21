"use client"
import Link from 'next/link'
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
  const [open, setOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-transparent">
      <div className="container flex items-center justify-between py-3">
        {/* Menú desplegable - Mejorado para móviles */}
        <div className="relative">
          <button 
            className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <span className="text-sm font-medium">Menú</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {/* Dropdown menu - Mejorado responsive */}
          {dropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-72 sm:w-80 bg-black/95 backdrop-blur rounded-lg shadow-lg border border-brand-accent/20 z-50">
              <div className="py-2">
                {nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-3 text-white hover:bg-brand-accent/20 hover:text-brand-accent transition-colors text-sm font-medium"
                    onClick={() => setDropdownOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Iniciales centradas - Responsive */}
        <Link href="#inicio" className="flex items-center">
          <span className="text-2xl sm:text-3xl font-bold text-brand-accent tracking-wider">GM</span>
        </Link>
        
        {/* Botón de contacto - Responsive */}
        <div className="flex items-center gap-2">
          <a href="#contacto" className="inline-flex items-center rounded-xl bg-brand-accent text-black px-3 py-2 text-xs sm:px-4 sm:py-2 sm:text-sm hover:bg-brand-accent-light shadow-lg transition font-medium">
            <span className="hidden sm:inline">Contacto</span>
            <span className="sm:hidden">Contacto</span>
          </a>
        </div>
      </div>
    </header>
  )
}


