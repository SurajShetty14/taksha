'use client'

import { motion, useMotionValue, useSpring } from 'framer-motion'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'

const HeroBackground = dynamic(() => import('@/components/three/HeroBackground'), { ssr: false })

function MagneticButton({
  href,
  className,
  children,
}: {
  href: string
  className: string
  children: ReactNode
}) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 20 })
  const springY = useSpring(y, { stiffness: 260, damping: 20 })
  const [isFinePointer, setIsFinePointer] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => {
      setIsFinePointer(mq.matches)
      if (!mq.matches) {
        x.set(0)
        y.set(0)
      }
    }
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [x, y])

  return (
    <motion.div
      className="w-full min-[360px]:w-auto"
      style={{ x: springX, y: springY }}
      onMouseMove={(event) => {
        if (!isFinePointer) return
        const rect = event.currentTarget.getBoundingClientRect()
        const rx = event.clientX - rect.left - rect.width / 2
        const ry = event.clientY - rect.top - rect.height / 2
        x.set((rx / (rect.width / 2)) * 8)
        y.set((ry / (rect.height / 2)) * 8)
      }}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      <Link href={href} className={`inline-flex w-full items-center justify-center text-center ${className}`}>
        {children}
      </Link>
    </motion.div>
  )
}

export default function Hero() {
  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <section className="hero-section relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0A0A0A] px-5 text-center md:px-8">
      <div className="absolute inset-0 z-0">
        <HeroBackground />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center pb-10 pt-16 md:pb-14 md:pt-20">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0, ease }}
          className="mb-4 text-[10px] uppercase tracking-[0.18em] text-[#8B8B8B] min-[360px]:mb-5 min-[360px]:text-[11px] min-[360px]:tracking-[0.24em] md:text-xs"
        >
          Full-Service Digital Agency
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="text-[clamp(2.2rem,12vw,7.1rem)] font-bold leading-[0.92] tracking-[-0.02em] text-white"
          style={{ fontFamily: 'Satoshi, Inter, sans-serif' }}
        >
          We Shape
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="mt-1 inline-block bg-gradient-to-r from-[#FF6B00] to-[#7B5EFF] bg-clip-text pb-[0.14em] pt-[0.06em] text-[clamp(2.2rem,12vw,7.1rem)] font-bold leading-[1.12] tracking-[-0.02em] text-transparent"
          style={{ fontFamily: 'Satoshi, Inter, sans-serif' }}
        >
          What You Imagine.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease }}
          className="mt-7 text-[11px] uppercase tracking-[0.22em] text-[#8B8B8B] md:text-sm"
        >
          We Shape. You Grow.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease }}
          className="mt-7 flex w-full max-w-[280px] flex-col items-center gap-3 min-[360px]:mt-8 min-[360px]:max-w-none min-[360px]:gap-4 sm:mt-10 sm:w-auto sm:flex-row"
        >
          <MagneticButton
            href="/contact"
            className="w-full rounded-full bg-gradient-to-r from-[#FF6B00] to-[#CC3D00] px-6 py-3.5 text-sm font-semibold text-black transition-opacity hover:opacity-95 min-[360px]:w-auto min-[360px]:px-8 min-[360px]:py-4"
          >
            Start a Project
          </MagneticButton>
          <MagneticButton
            href="/work"
            className="w-full rounded-full border border-white px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] min-[360px]:w-auto min-[360px]:px-8 min-[360px]:py-4"
          >
            See Our Work
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[#888888] md:bottom-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="text-2xl"
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  )
}
