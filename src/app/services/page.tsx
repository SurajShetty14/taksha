'use client'

import { SERVICES } from '@/lib/constants'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BarChart3,
  Bot,
  Building2,
  Cloud,
  Code2,
  Palette,
  TrendingUp,
  Video,
  type LucideIcon,
} from 'lucide-react'
import { useState } from 'react'

const ICONS: Record<string, LucideIcon> = {
  Bot,
  Code2,
  BarChart3,
  Cloud,
  Building2,
  Palette,
  Video,
  TrendingUp,
}

export default function ServicesPage() {
  const [openId, setOpenId] = useState<number>(1)

  return (
    <main className="bg-[#0A0A0A] px-5 pb-20 pt-28 md:px-8 md:pb-28 md:pt-36">
      <section className="mx-auto w-full max-w-[1100px]">
        <div className="text-center">
          <h1
            className="text-5xl font-bold text-white md:text-7xl"
            style={{ fontFamily: 'Satoshi, Inter, sans-serif' }}
          >
            Our Services
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-base text-[#888888] md:text-lg">
            Full-spectrum execution across strategy, technology, data, design, and growth.
          </p>
          <div className="mx-auto mt-6 h-1 w-36 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#CC3D00]" />
        </div>

        <div className="mt-12 space-y-4">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon] ?? Bot
            const isOpen = openId === service.id
            const accent = index % 2 === 0 ? '#FF6B00' : '#7B5EFF'

            return (
              <div
                key={service.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111]"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <button
                  type="button"
                  onClick={() => setOpenId((prev) => (prev === service.id ? 0 : service.id))}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-7"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <span className="mt-0.5 rounded-lg p-2" style={{ backgroundColor: `${accent}1a` }}>
                      <Icon size={20} color={accent} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold text-white">{service.title}</h3>
                      <p className="mt-1 truncate text-sm text-[#888888]">{service.description}</p>
                    </div>
                  </div>
                  <motion.span
                    className="text-2xl text-[#888888]"
                    animate={{ rotate: isOpen ? 45 : 0, color: isOpen ? accent : '#888888' }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/10 px-5 pb-6 pt-5 md:px-7">
                        <p className="text-sm leading-7 text-[#B3B3B3]">{service.description}</p>
                        <ul className="mt-4 space-y-2">
                          {service.items.map((item) => (
                            <li key={item} className="text-sm text-[#888888]">
                              • {item}
                            </li>
                          ))}
                        </ul>
                        <a
                          href="/contact"
                          className="mt-5 inline-flex items-center text-sm font-semibold"
                          style={{ color: accent }}
                        >
                          Discuss This <span className="ml-2">→</span>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}
