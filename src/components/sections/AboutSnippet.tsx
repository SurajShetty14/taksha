'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

function splitWords(text: string) {
  return text.split(' ').map((word, i, arr) => (
    <span key={`${word}-${i}`} className="reveal-word inline-block mr-[0.3em]">
      {word}
      {i < arr.length - 1 ? ' ' : ''}
    </span>
  ))
}

export default function AboutSnippet() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('.reveal-word')
      gsap.fromTo(
        words,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power3.out',
          stagger: 0.03,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const headingStart = 'We are the modern craftsmen'
  const body =
    'Born from a deep belief that great technology and great design are inseparable. Based in Bengaluru, we build, brand and grow businesses across India and beyond.'

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden py-0">
      <div className="relative hidden min-h-[88vh] w-full md:block md:min-h-screen">
        <Image
          src="/images/wwrImage.png"
          alt="Taksha who we are mark background"
          fill
          priority
          className="object-cover object-[72%_50%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/92 via-[#0A0A0A]/64 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,107,0,0.09),transparent_42%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28 bg-gradient-to-b from-[#0A0A0A] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-[#0A0A0A] to-transparent" />

        <div className="relative z-10 flex min-h-[88vh] w-full max-w-[760px] flex-col justify-center px-5 md:min-h-screen md:px-10 lg:max-w-[58%] lg:px-12">
          <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#FF6B00]">Who We Are</p>

          <h2 className="text-4xl font-bold leading-[1.05] text-white md:text-5xl lg:text-6xl" style={{ fontFamily: 'Satoshi, Inter, sans-serif' }}>
            {splitWords(headingStart)}
          </h2>

          <div className="mt-7 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#7B5EFF]" />

          <p className="mt-5 max-w-xl text-base leading-8 text-[#8A8A8A] md:mt-6 md:text-[17px]">
            {splitWords(body)}
          </p>

          <div className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center rounded-full border border-[#FF6B00]/60 bg-[#0A0A0A]/55 px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
            >
              Our Story <span className="ml-3">→</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="relative w-full overflow-hidden md:hidden">
        <div className="relative aspect-[3/4] w-full">
          <Image
            src="/images/mbwwrImage.png"
            alt="Taksha who we are mobile background"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0A0A]/72" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0A0A0A] to-transparent" />
        </div>

        <div className="px-5 pb-10 pt-6">
          <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-[#FF6B00]">Who We Are</p>

          <h2 className="text-[36px] font-bold leading-[1.06] text-white sm:text-[40px]" style={{ fontFamily: 'Satoshi, Inter, sans-serif' }}>
            {splitWords(headingStart)}
          </h2>

          <div className="mt-5 h-[3px] w-12 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#7B5EFF]" />

          <p className="mt-5 text-[15px] leading-8 text-[#8A8A8A] sm:text-base">{splitWords(body)}</p>

          <div className="mt-7">
            <Link
              href="/about"
              className="inline-flex items-center rounded-full border border-[#FF6B00]/70 bg-[#0A0A0A]/55 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
            >
              Our Story <span className="ml-3">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
