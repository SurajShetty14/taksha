'use client'

import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0 })
  const glowPos = useRef({ x: 0, y: 0 })
  const rafId = useRef<number | undefined>(undefined)
  const [isVisible, setIsVisible] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return

    pos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    glowPos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 }

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
    }
    const onEnter = () => setIsVisible(true)
    const onLeave = () => setIsVisible(false)

    const onEnterLink = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(-50%, -50%) scale(2.5)`
        dotRef.current.style.opacity = '0.6'
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(-50%, -50%) scale(1.6)`
      }
    }

    const onLeaveLink = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(-50%, -50%) scale(1)`
        dotRef.current.style.opacity = '1'
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(-50%, -50%) scale(1)`
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseenter', onEnter)
    document.addEventListener('mouseleave', onLeave)

    // Add hover listeners to all interactive elements
    const interactiveElements = Array.from(document.querySelectorAll('a, button, [data-cursor]'))
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', onEnterLink)
      el.addEventListener('mouseleave', onLeaveLink)
    })

    const animate = () => {
      // Dot follows instantly
      if (dotRef.current) {
        dotRef.current.style.left = `${pos.current.x}px`
        dotRef.current.style.top = `${pos.current.y}px`
      }

      // Glow follows with smooth lerp
      glowPos.current.x += (pos.current.x - glowPos.current.x) * 0.12
      glowPos.current.y += (pos.current.y - glowPos.current.y) * 0.12

      if (glowRef.current) {
        glowRef.current.style.left = `${glowPos.current.x}px`
        glowRef.current.style.top = `${glowPos.current.y}px`
      }

      rafId.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseenter', onEnter)
      document.removeEventListener('mouseleave', onLeave)
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterLink)
        el.removeEventListener('mouseleave', onLeaveLink)
      })
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      {/* Main dot — solid, sharp, follows instantly */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          backgroundColor: '#FF6B00',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%) scale(1)',
          pointerEvents: 'none',
          zIndex: 99999,
          opacity: isVisible ? 1 : 0,
          transition: 'transform 0.15s ease, opacity 0.3s ease',
          willChange: 'left, top',
          mixBlendMode: 'normal',
        }}
      />

      {/* Outer glow ring — follows with lag */}
      <div
        ref={glowRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          border: '1px solid rgba(255, 107, 0, 0.5)',
          transform: 'translate(-50%, -50%) scale(1)',
          pointerEvents: 'none',
          zIndex: 99998,
          opacity: isVisible ? 1 : 0,
          transition: 'transform 0.3s ease, opacity 0.3s ease',
          willChange: 'left, top',
          boxShadow: '0 0 8px rgba(255, 107, 0, 0.2)',
        }}
      />
    </>
  )
}
