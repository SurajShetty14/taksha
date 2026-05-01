'use client'

import { SERVICES } from '@/lib/constants'
import { motion } from 'framer-motion'
import { AtSign, Camera, Globe, Mail } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const socials = [
  { label: 'Globe', href: 'https://taaksha.com', icon: Globe },
  { label: 'Instagram', href: 'https://www.instagram.com', icon: Camera },
  { label: 'Mail', href: 'mailto:hello@taaksha.com', icon: Mail },
  { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: AtSign },
]

export default function Footer() {
  return (
    <motion.footer
      className="mt-20 bg-[#0A0A0A] text-[#888888]"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="h-[2px] w-full bg-gradient-to-r from-[#FF6B00] to-[#7B5EFF]" />

      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-10 px-5 py-14 md:grid-cols-3 md:gap-14 md:px-8">
        <div className="space-y-5">
          <Link href="/" className="inline-flex items-center" aria-label="Taksha home">
            <Image src="/images/TakshaLogo.png" alt="Taksha logo" width={360} height={105} className="h-12 w-auto" />
          </Link>

          <p className="text-sm text-[#888888]">We Shape. You Grow.</p>
          <p className="max-w-sm text-sm leading-7 text-[#888888]">
            Building digital products, automation systems, and growth engines
            <br />
            for modern businesses worldwide.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-base font-semibold text-[#888888]">Services</h3>
          <ul className="space-y-2">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <Link
                  href={`/services#${service.id}`}
                  className="text-sm text-[#888888] transition-colors hover:text-[#FF6B00]"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-base font-semibold text-[#888888]">Connect</h3>
          <div className="mb-6 flex items-center gap-4">
            {socials.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="text-[#555555] transition-colors hover:text-[#FF6B00]"
                >
                  <Icon size={20} />
                </a>
              )
            })}
          </div>
          <a href="mailto:hello@taaksha.com" className="text-sm text-[#888888] transition-colors hover:text-[#FF6B00]">
            hello@taaksha.com
          </a>
        </div>
      </div>

      <div className="border-t" style={{ borderTopColor: 'rgba(255,255,255,0.06)' }}>
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-5 py-5 text-sm text-[#888888] md:flex-row md:items-center md:justify-between md:px-8">
          <p>© 2025 Taksha. All rights reserved.</p>
          <Link href="/privacy-policy" className="transition-colors hover:text-[#FF6B00]">
            Privacy Policy
          </Link>
          <a href="https://taaksha.com" className="transition-colors hover:text-[#FF6B00]">
            taaksha.com
          </a>
        </div>
      </div>
    </motion.footer>
  )
}
