'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { useEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    name: 'Aaptor AI Platform',
    category: 'SaaS, AI',
    className: 'md:col-span-2 md:min-h-[360px]',
    overlay: 'from-[#FF6B00] via-[#FF6B00]/70 to-[#7B5EFF]/55',
    speed: 0.1,
  },
  {
    name: 'Al Shamlan Power BI Dashboard',
    category: 'Data & BI',
    className: 'md:min-h-[320px]',
    overlay: 'from-[#7B5EFF] via-[#7B5EFF]/65 to-[#FF6B00]/45',
    speed: 0.15,
  },
  {
    name: 'Gisul Company Website',
    category: 'Web Design',
    className: 'md:min-h-[320px]',
    overlay: 'from-[#FF6B00] via-[#CC3D00]/70 to-[#7B5EFF]/45',
    speed: 0.2,
  },
]

export default function WorkPreview() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRefs = useRef<Array<HTMLElement | null>>([])

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, index) => {
        if (!card) return
        const speed = projects[index].speed
        const distance = 130 * speed

        gsap.fromTo(
          card,
          { y: distance * -0.5 },
          {
            y: distance,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="mx-auto w-full max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
      <p className="text-xs uppercase tracking-[0.2em] text-[#FF6B00]">Selected Work</p>
      <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">Selected Work</h2>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <article
            key={project.name}
            ref={(el) => {
              cardRefs.current[index] = el
            }}
            data-cursor-card
            className={`group relative isolate overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#101010] via-[#0e0e0e] to-[#171717] p-7 ${project.className}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${project.overlay} opacity-60 transition-opacity duration-300 group-hover:opacity-85`} />

            <span className="absolute right-5 top-5 z-10 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.12em] text-white/85 backdrop-blur-md">
              {project.category}
            </span>

            <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <Link
                href="/work"
                className="rounded-full border border-white/30 bg-black/35 px-5 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
              >
                View Case Study →
              </Link>
            </div>

            <h3 className="absolute bottom-6 left-6 z-10 max-w-[85%] text-2xl font-bold text-white md:text-[28px]">
              {project.name}
            </h3>
          </article>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          href="/work"
          className="rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
        >
          View All Work →
        </Link>
      </div>
    </section>
  )
}
