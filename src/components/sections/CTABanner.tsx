'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function CTABanner() {
  return (
    <motion.section
      className="px-5 py-20 md:px-8 md:py-28"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="cta-wrap mx-auto w-full max-w-[1400px] rounded-3xl">
        <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#0A0A0A] px-6 py-16 text-center md:px-10 md:py-20">
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 30% 35%, rgba(255,107,0,0.42), rgba(123,94,255,0.34) 58%, rgba(123,94,255,0.08) 100%)',
              filter: 'blur(80px)',
            }}
            animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <h2
              className="text-4xl font-bold leading-tight text-white md:text-5xl"
              style={{ fontFamily: 'Satoshi, Inter, sans-serif' }}
            >
              Ready to Build{' '}
              <span className="bg-gradient-to-r from-[#FF6B00] to-[#7B5EFF] bg-clip-text text-transparent">
                Something Great?
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-[#888888] md:text-lg">
              Let&apos;s turn your idea into reality. From concept to launch.
            </p>

            <div
              className="pointer-events-none absolute left-1/2 top-[82%] h-24 w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:top-[79%] sm:h-28 sm:w-[420px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,107,0,0.22) 0%, rgba(123,94,255,0.18) 52%, rgba(123,94,255,0.00) 100%)',
                filter: 'blur(34px)',
              }}
            />
            <div className="relative mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="rounded-full bg-gradient-to-r from-[#FF6B00] to-[#CC3D00] px-8 py-4 text-sm font-semibold text-black transition-opacity hover:opacity-95"
              >
                Start a Project
              </Link>
              <a
                href="mailto:hello@taaksha.com"
                className="rounded-full border border-white/25 bg-transparent px-8 py-4 text-sm font-semibold text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
              >
                hello@taaksha.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .cta-wrap {
          border: 1px solid transparent;
          background: linear-gradient(#0a0a0a, #0a0a0a) padding-box,
            linear-gradient(135deg, #ff6b00, #7b5eff, #ff6b00) border-box;
          background-size: 100% 100%, 240% 240%;
          animation: borderRotate 4s linear infinite;
        }

        @keyframes borderRotate {
          0% {
            background-position: 0 0, 0% 50%;
          }
          100% {
            background-position: 0 0, 200% 50%;
          }
        }

      `}</style>
    </motion.section>
  )
}
