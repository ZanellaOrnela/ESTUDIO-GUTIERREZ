"use client"
import Link from 'next/link'

export default function WhatsAppFloat() {
  const phone = '+5491144938686'
  const message = encodeURIComponent('Hola, quisiera realizar una consulta. Gracias.')
  const href = `https://wa.me/${phone}?text=${message}`
  return (
    <Link
      href={href}
      target="_blank"
      aria-label="WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition"
    >
      {/* Simple WhatsApp glyph */}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M20.52 3.48A11.94 11.94 0 0 0 12.06 0C5.5 0 .2 5.3.2 11.86c0 2.09.54 4.1 1.57 5.9L0 24l6.41-1.66a11.78 11.78 0 0 0 5.65 1.45h.01c6.56 0 11.86-5.3 11.86-11.86 0-3.17-1.24-6.16-3.41-8.45ZM12.07 21.2h-.01a9.33 9.33 0 0 1-4.77-1.3l-.34-.2-3.8.98 1.02-3.7-.22-.35a9.32 9.32 0 0 1-1.42-4.96c0-5.16 4.2-9.36 9.37-9.36 2.5 0 4.85.97 6.62 2.74a9.3 9.3 0 0 1 2.74 6.62c0 5.16-4.2 9.36-9.37 9.36Zm5.34-6.98c-.29-.14-1.72-.85-1.98-.95-.26-.1-.45-.14-.64.14-.19.29-.73.95-.9 1.14-.17.19-.33.22-.62.07-.29-.14-1.23-.45-2.35-1.43-.86-.77-1.45-1.72-1.62-2-.17-.29-.02-.45.12-.59.12-.12.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.55-.88-2.12-.23-.56-.47-.48-.64-.49l-.55-.01c-.19 0-.5.07-.76.36-.26.29-1 1-1 2.43s1.02 2.82 1.16 3.02c.14.19 2 3.05 4.84 4.28.68.29 1.21.46 1.62.59.68.22 1.31.19 1.8.12.55-.08 1.72-.7 1.96-1.37.24-.67.24-1.24.17-1.37-.07-.12-.26-.19-.55-.33Z"/>
      </svg>
    </Link>
  )
}


