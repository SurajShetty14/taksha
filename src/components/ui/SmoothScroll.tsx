'use client'

import Lenis from 'lenis'
import gsap from 'gsap'
import { useEffect, type ReactNode } from 'react'

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    gsap.ticker.lagSmoothing(0)

    const lenis = new Lenis({
      duration: 1.2,
      easing: easeInOutCubic,
      smoothWheel: true,
      autoRaf: false,
    })

    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(onTick)

    return () => {
      gsap.ticker.remove(onTick)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
