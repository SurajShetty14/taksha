'use client'

import CTABanner from '@/components/sections/CTABanner'
import { motion } from 'framer-motion'
import { Compass, Gem, Lightbulb, TrendingUp } from 'lucide-react'

const chapters = [
  {
    number: '01',
    title: 'Name',
    text: 'Taksha is inspired by craftsmanship and intentional creation. We chose a name that reflects building with purpose, not just shipping features.',
  },
  {
    number: '02',
    title: 'Symbol',
    text: 'Our T mark represents structure and strength with a modern edge. It is simple by design, bold in intent, and instantly recognizable.',
  },
  {
    number: '03',
    title: 'Colors',
    text: 'Orange captures energy and action. Purple brings depth and imagination. Together they reflect our blend of execution and creative thinking.',
  },
  {
    number: '04',
    title: 'Tagline',
    text: 'We Shape. You Grow. is our operating philosophy. We shape technology, design, and strategy so our clients can focus on scaling with confidence.',
  },
  {
    number: '05',
    title: 'Promise',
    text: 'From concept to launch, we remain accountable to outcomes. Our promise is craftsmanship, clarity, and momentum in every engagement.',
  },
]

const values = [
  {
    title: 'Precision',
    description: 'Every detail matters. We engineer with intent and design with clarity.',
    icon: Compass,
  },
  {
    title: 'Innovation',
    description: 'We combine emerging tech with practical business outcomes.',
    icon: Lightbulb,
  },
  {
    title: 'Craft',
    description: 'Great products are made through care, iteration, and taste.',
    icon: Gem,
  },
  {
    title: 'Growth',
    description: 'We build systems that help teams and brands scale sustainably.',
    icon: TrendingUp,
  },
]

const teamPlaceholders = [
  { name: 'Coming Soon', role: 'Founding Team' },
  { name: 'Coming Soon', role: 'Product & Engineering' },
  { name: 'Coming Soon', role: 'Creative & Growth' },
]

export default function AboutPage() {
  return (
    <main className="bg-[#0A0A0A]">
      <section className="mx-auto w-full max-w-[1400px] px-5 pb-20 pt-28 md:px-8 md:pb-28 md:pt-36">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl text-5xl font-bold leading-tight text-white md:text-7xl"
          style={{ fontFamily: 'Satoshi, Inter, sans-serif' }}
        >
          The Craftsmen Behind the Craft
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-3xl text-base leading-8 text-[#888888] md:text-lg"
        >
          Taksha is a modern digital studio built at the intersection of technology, design, and growth.
          We partner with ambitious teams to build meaningful products and enduring brands.
        </motion.p>
      </section>

      <section className="mx-auto w-full max-w-[1400px] px-5 pb-20 md:px-8 md:pb-28">
        <div className="relative border-l border-white/10 pl-8 md:pl-12">
          {chapters.map((chapter, index) => (
            <motion.article
              key={chapter.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-14 last:mb-0"
            >
              <span className="pointer-events-none absolute -left-7 top-3 h-3 w-3 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#7B5EFF]" />
              <span
                className="pointer-events-none absolute -top-8 left-0 text-7xl font-bold text-white/5 md:text-8xl"
                style={{ fontFamily: 'Satoshi, Inter, sans-serif' }}
              >
                {chapter.number}
              </span>
              <h2 className="relative text-2xl font-bold text-white md:text-3xl">
                Chapter {chapter.number}: {chapter.title}
              </h2>
              <p className="relative mt-4 max-w-3xl text-base leading-8 text-[#888888]">{chapter.text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1400px] px-5 pb-20 md:px-8 md:pb-28">
        <h3 className="text-sm uppercase tracking-[0.2em] text-[#FF6B00]">Values</h3>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {values.map((value, index) => {
            const accent = index % 2 === 0 ? '#FF6B00' : '#7B5EFF'
            const Icon = value.icon

            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="rounded-2xl border border-white/10 bg-[#111111] p-7"
              >
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${accent}1f` }}
                >
                  <Icon size={20} color={accent} />
                </span>
                <h4 className="mt-4 text-xl font-bold text-white">{value.title}</h4>
                <p className="mt-3 text-sm leading-7 text-[#888888]">{value.description}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1400px] px-5 pb-20 md:px-8 md:pb-28">
        <h3 className="text-sm uppercase tracking-[0.2em] text-[#FF6B00]">Team</h3>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {teamPlaceholders.map((member, index) => (
            <motion.article
              key={member.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-2xl border border-white/10 bg-[#111111] p-7"
            >
              <div className="h-20 w-20 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#7B5EFF]" />
              <h4 className="mt-5 text-2xl font-bold text-white">{member.name}</h4>
              <p className="mt-2 text-sm text-[#888888]">{member.role}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <CTABanner />
    </main>
  )
}
