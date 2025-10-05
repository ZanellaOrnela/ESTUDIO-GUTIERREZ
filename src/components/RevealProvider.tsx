"use client"
import { useRevealOnScroll } from '@/lib/observer'
import { useEffect } from 'react'

export default function RevealProvider({ children }: { children: React.ReactNode }) {
  useRevealOnScroll()
  useEffect(() => {
    const root = document.querySelectorAll<HTMLElement>('.load-reveal')
    requestAnimationFrame(() => {
      root.forEach((el) => el.classList.add('ready'))
    })
  }, [])
  return <>{children}</>
}


