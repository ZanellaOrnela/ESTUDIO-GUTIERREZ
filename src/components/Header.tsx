"use client"
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition ${scrolled ? 'bg-brand.white/85 shadow-md backdrop-blur' : 'bg-transparent'}`}>
      <div className="container flex items-center justify-between py-3">
        <Link href="#inicio" className="flex items-center gap-3">
          <Image
            src="/ChatGPT Image Oct 5, 2025, 03_05_30 PM.png"
            alt="Logo Estudio Jurídico Mazzeo"
            width={36}
            height={36}
            priority
            className="h-9 w-9 rounded-full object-contain"
          />
          <span className={`font-semibold tracking-tight text-white`}>Estudio Jurídico Mazzeo</span>
        </Link>
        <nav className="hidden md:flex gap-6 text-sm">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-white/90 hover:text-white transition-colors`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contacto" className="ml-2 hidden md:inline-flex items-center rounded-xl bg-[color:var(--brand-primary)] text-white px-3 py-1.5 text-sm hover:bg-[color:var(--brand-secondary)] shadow-lg transition">Contacto</a>
          <button aria-label="Abrir menú" className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10`} onClick={() => setOpen((v) => !v)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-[color:var(--brand-gray-light)] bg-brand.white/95 backdrop-blur">
          <div className="container py-3 flex flex-col gap-2">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="py-2 text-slate-700 hover:text-[color:var(--brand-primary)]" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="#contacto" className="mt-2 inline-flex items-center justify-center rounded-xl bg-[color:var(--brand-primary)] text-white px-3 py-2 text-sm hover:bg-[color:var(--brand-secondary)] shadow-lg transition" onClick={() => setOpen(false)}>Contacto</a>
          </div>
        </div>
      )}
    </header>
  )
}


