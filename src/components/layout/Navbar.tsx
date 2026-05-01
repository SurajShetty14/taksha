'use client'

import { NAV_LINKS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const SCROLL_THRESHOLD = 50

const menuContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
  exit: {
    opacity: 0,
    transition: { staggerChildren: 0.04, staggerDirection: -1 },
  },
}

const menuItem = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 380, damping: 28 },
  },
  exit: { opacity: 0, y: 16 },
}

function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-0" aria-label="Taksha home">
      <Image
        src="/images/TakshaLogo.png"
        alt="Taksha logo"
        width={320}
        height={90}
        className="h-8 w-auto min-[360px]:h-9 md:h-12"
        priority
      />
    </Link>
  )
}

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > SCROLL_THRESHOLD)
  })

  useEffect(() => {
    setScrolled(window.scrollY > SCROLL_THRESHOLD)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <motion.header
        className={cn('fixed left-0 right-0 top-0 z-[1000] flex h-[56px] items-center min-[360px]:h-[60px] md:h-[72px]')}
        initial={false}
        animate={{
          backgroundColor: scrolled ? 'rgba(10, 10, 10, 0.7)' : 'rgba(10, 10, 10, 0)',
          borderBottomColor: scrolled ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0)',
          backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{
          borderBottomWidth: 1,
          borderBottomStyle: 'solid',
        }}
      >
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-3 min-[360px]:px-5 md:px-8">
          <Logo />

          <nav className="hidden items-center gap-10 md:flex" aria-label="Main">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-sm font-medium tracking-wide transition-colors ${
                    active ? 'text-white' : 'text-white/80 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {active ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-[#FF6B00] to-[#CC3D00]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  ) : (
                    <motion.span
                      className="absolute bottom-0 left-0 h-0.5 w-full origin-left rounded-full bg-gradient-to-r from-[#FF6B00] to-[#CC3D00]"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              )
            })}

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }}>
              <Link
                href="/contact"
                className="group relative inline-flex rounded-full bg-gradient-to-r from-[#FF6B00] to-[#CC3D00] p-px"
              >
                <span className="flex items-center justify-center rounded-full bg-transparent px-5 py-2 text-sm font-semibold text-white transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-[#FF6B00] group-hover:to-[#CC3D00]">
                  Let&apos;s Talk
                </span>
              </Link>
            </motion.div>
          </nav>

          <motion.button
            type="button"
            className="relative flex h-9 w-9 flex-col items-center justify-center md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <motion.span
              className="block h-0.5 w-6 rounded-full bg-white"
              animate={mobileOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.span
              className="block h-0.5 w-6 rounded-full bg-white"
              animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block h-0.5 w-6 rounded-full bg-white"
              animate={mobileOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[999] flex flex-col bg-[#0A0A0A] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.nav
              className="flex flex-1 flex-col items-center justify-center gap-2 px-8 pt-20"
              variants={menuContainer}
              initial="hidden"
              animate="show"
              exit="exit"
              aria-label="Mobile"
            >
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href)
                return (
                  <motion.div key={link.href} variants={menuItem}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-3 text-center text-3xl font-semibold tracking-tight ${
                        active ? 'text-white' : 'text-white/70'
                      }`}
                    >
                      {active ? (
                        <span className="bg-gradient-to-r from-[#FF6B00] to-[#CC3D00] bg-clip-text text-transparent">
                          {link.label}
                        </span>
                      ) : (
                        link.label
                      )}
                    </Link>
                  </motion.div>
                )
              })}
              <motion.div variants={menuItem} className="mt-8">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-block rounded-full bg-gradient-to-r from-[#FF6B00] to-[#CC3D00] px-10 py-4 text-lg font-semibold text-white"
                >
                  Let&apos;s Talk
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
