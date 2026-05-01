'use client'

import { STATS } from '@/lib/constants'
import { gsap } from 'gsap'
import { useEffect, useRef } from 'react'

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null)
  const numberRefs = useRef<Array<HTMLSpanElement | null>>([])

  useEffect(() => {
    if (!sectionRef.current) return

    const section = sectionRef.current
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          STATS.forEach((stat, index) => {
            const el = numberRefs.current[index]
            if (!el) return

            const counter = { value: 0 }
            gsap.to(counter, {
              value: stat.number,
              duration: 2,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = `${Math.round(counter.value)}${stat.suffix}`
              },
            })
          })

          observer.disconnect()
        })
      },
      { threshold: 0.35 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="w-full bg-[#111111] py-2 md:py-4">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-4">
        {STATS.map((stat, index) => (
          <div key={stat.label} className="relative px-3 py-8 text-center sm:px-5 sm:py-10 md:px-8 md:py-14">
            <h3
              className="whitespace-nowrap text-[38px] font-bold leading-none min-[360px]:text-[42px] sm:text-[56px] md:text-[72px]"
              style={{
                fontFamily: 'Satoshi, Inter, sans-serif',
                ...(index === 0
                  ? { color: '#FF6B00' }
                  : index === 1
                    ? {
                        background: 'linear-gradient(135deg, #FF6B00, #7B5EFF)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }
                    : index === 2
                      ? { color: '#7B5EFF' }
                      : { color: '#FF6B00' }),
              }}
            >
              <span
                ref={(el) => {
                  numberRefs.current[index] = el
                }}
              >
                0{stat.suffix}
              </span>
            </h3>
            <p className="mt-2 text-xs text-[#888888] min-[360px]:mt-3 min-[360px]:text-sm">{stat.label}</p>

            {index < STATS.length - 1 && (
              <span
                className="absolute right-0 top-1/2 hidden -translate-y-1/2 md:block"
                style={{ width: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.08)' }}
                aria-hidden
              />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
