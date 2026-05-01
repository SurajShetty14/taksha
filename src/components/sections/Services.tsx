'use client'

import { SERVICES } from '@/lib/constants'
import { motion } from 'framer-motion'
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

export default function Services() {
  return (
    <section className="mx-auto w-full max-w-[1400px] px-5 pb-20 pt-24 md:px-8 md:pb-28 md:pt-[120px]">
      <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#FF6B00]">What We Do</p>
      <h2 className="text-[42px] font-bold leading-[1.04] text-white md:text-[56px]">Our Services</h2>
      <div
        style={{
          width: '48px',
          height: '3px',
          background: 'linear-gradient(90deg, #FF6B00, #7B5EFF)',
          borderRadius: '2px',
          marginTop: '16px',
          marginBottom: '56px',
        }}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {SERVICES.map((service, index) => {
          const Icon = ICONS[service.icon] ?? Bot
          const isOrange = index % 2 === 0
          const accent = isOrange ? '#FF6B00' : '#7B5EFF'
          const glow = isOrange ? '0 0 16px rgba(255,107,0,0.3)' : '0 0 16px rgba(123,94,255,0.3)'
          const topShadow = isOrange ? '0 0 24px rgba(255,107,0,0.08)' : '0 0 24px rgba(123,94,255,0.08)'
          const borderColor = 'rgba(255,255,255,0.06)'
          const number = String(index + 1).padStart(2, '0')

          return (
            <motion.div
              key={service.id}
              data-cursor-card
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="group relative overflow-hidden rounded-2xl p-7 md:p-8"
              style={{
                border: `1px solid ${borderColor}`,
                background: '#111111',
                transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                minHeight: '280px',
              }}
            >
              <div
                className="pointer-events-none absolute left-0 right-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
              />
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at 20% 0%, ${accent}1f 0%, transparent 60%)`,
                }}
              />

              <div className="relative z-10 flex h-full flex-col">
                <div className="mb-6 flex items-start justify-between">
                  <div
                    className="icon-wrap inline-flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: `${accent}1a`,
                      transition: 'box-shadow 0.35s ease',
                    }}
                  >
                    <Icon size={20} color={accent} />
                  </div>
                  <span className="text-[11px] font-semibold tracking-[0.15em] text-white/20">{number}</span>
                </div>

                <h3 className="text-[20px] font-bold text-white">{service.title}</h3>
                <p
                  className="mt-3 text-[14px] text-[#888888]"
                  style={{
                    lineHeight: 1.7,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {service.description}
                </p>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: accent,
                    fontSize: '13px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    fontWeight: '600',
                    transition: 'gap 0.3s ease',
                  }}
                  className="group-hover:gap-4"
                >
                  <span>Explore</span>
                  <span style={{ fontSize: '16px' }}>→</span>
                </div>
              </div>

              <style jsx>{`
                .group:hover {
                  transform: translateY(-8px);
                  background: #161616;
                  border-color: ${accent};
                  box-shadow: ${topShadow};
                }
                .group:hover .icon-wrap {
                  box-shadow: ${glow};
                }
              `}</style>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
