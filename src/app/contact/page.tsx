'use client'

import { SERVICES } from '@/lib/constants'
import { AtSign, Camera, CirclePlay, Globe, Mail, MapPin } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

type FormValues = {
  fullName: string
  email: string
  companyName: string
  serviceNeeded: string
  budgetRange: string
  message: string
}

const budgetOptions = ['Under ₹50K', '₹50K–₹2L', '₹2L–₹10L', '₹10L+']

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: Globe },
  { label: 'Instagram', href: 'https://www.instagram.com', icon: Camera },
  { label: 'Twitter', href: 'https://x.com', icon: AtSign },
  { label: 'YouTube', href: 'https://www.youtube.com', icon: CirclePlay },
]

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="mt-2 text-xs text-[#FF6B00]">{message}</p>
}

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    defaultValues: {
      fullName: '',
      email: '',
      companyName: '',
      serviceNeeded: '',
      budgetRange: '',
      message: '',
    },
  })

  const onSubmit = async () => {
    setSent(false)
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setSent(true)
    reset()
  }

  return (
    <main className="bg-[#0A0A0A] px-5 pb-20 pt-28 md:px-8 md:pb-28 md:pt-36">
      <section className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="lg:pt-8">
          <h1
            className="text-4xl font-bold text-white md:text-6xl"
            style={{ fontFamily: 'Satoshi, Inter, sans-serif' }}
          >
            Let&apos;s Build Together
          </h1>

          <div className="mt-8 space-y-4 text-[#B3B3B3]">
            <a
              href="mailto:hello@taaksha.com"
              className="inline-flex items-center gap-3 transition-colors hover:text-[#FF6B00]"
            >
              <Mail size={18} />
              <span>hello@taaksha.com</span>
            </a>
            <p className="inline-flex items-center gap-3">
              <MapPin size={18} />
              <span>Bengaluru, Karnataka, India</span>
            </p>
          </div>

          <div className="mt-8 flex items-center gap-4">
            {socials.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="rounded-full border border-white/10 p-2.5 text-[#888888] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
                >
                  <Icon size={18} />
                </a>
              )
            })}
          </div>

          <p className="mt-8 text-sm text-[#888888]">Office Hours: Mon–Sat, 9AM–7PM IST</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0D0D0D] p-5 md:p-7">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="field-wrap">
              <input
                id="fullName"
                type="text"
                placeholder=" "
                className="field-input peer"
                {...register('fullName', { required: 'Full Name is required' })}
              />
              <label htmlFor="fullName" className="field-label">
                Full Name
              </label>
              <FieldError message={errors.fullName?.message} />
            </div>

            <div className="field-wrap">
              <input
                id="email"
                type="email"
                placeholder=" "
                className="field-input peer"
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                })}
              />
              <label htmlFor="email" className="field-label">
                Email
              </label>
              <FieldError message={errors.email?.message} />
            </div>

            <div className="field-wrap">
              <input id="companyName" type="text" placeholder=" " className="field-input peer" {...register('companyName')} />
              <label htmlFor="companyName" className="field-label">
                Company Name
              </label>
            </div>

            <div className="field-wrap">
              <select
                id="serviceNeeded"
                className="field-input peer"
                {...register('serviceNeeded', { required: 'Please select a service' })}
                defaultValue=""
              >
                <option value="" disabled>
                  Select service
                </option>
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
              <label htmlFor="serviceNeeded" className="field-label field-label-active">
                Service Needed
              </label>
              <FieldError message={errors.serviceNeeded?.message} />
            </div>

            <div className="field-wrap">
              <select
                id="budgetRange"
                className="field-input peer"
                {...register('budgetRange', { required: 'Please select a budget range' })}
                defaultValue=""
              >
                <option value="" disabled>
                  Select budget
                </option>
                {budgetOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <label htmlFor="budgetRange" className="field-label field-label-active">
                Budget Range
              </label>
              <FieldError message={errors.budgetRange?.message} />
            </div>

            <div className="field-wrap">
              <textarea
                id="message"
                rows={4}
                placeholder=" "
                className="field-input peer resize-none"
                {...register('message', { required: 'Message is required' })}
              />
              <label htmlFor="message" className="field-label">
                Message
              </label>
              <FieldError message={errors.message?.message} />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#CC3D00] px-6 py-4 text-sm font-semibold text-black transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-75"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                  Sending...
                </>
              ) : sent ? (
                <>
                  <span className="checkmark">✓</span>
                  Message Sent
                </>
              ) : (
                <>Send Message →</>
              )}
            </button>
          </form>
        </div>
      </section>

      <style jsx>{`
        .field-wrap {
          position: relative;
          border-radius: 14px;
          padding: 1px;
          background: rgba(255, 255, 255, 0.08);
          transition: background 0.25s ease;
        }

        .field-wrap:focus-within {
          background: linear-gradient(135deg, #ff6b00, #cc3d00);
        }

        .field-input {
          width: 100%;
          border: 0;
          border-radius: 13px;
          background: #111111;
          padding: 18px 14px 10px;
          color: #ffffff;
          font-size: 14px;
          outline: none;
        }

        .field-input::placeholder {
          color: transparent;
        }

        .field-label {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #888888;
          font-size: 13px;
          transition: all 0.2s ease;
          pointer-events: none;
          background: #111111;
          padding: 0 4px;
        }

        .peer:focus + .field-label,
        .peer:not(:placeholder-shown) + .field-label {
          top: 3px;
          transform: translateY(0);
          font-size: 11px;
          color: #ff6b00;
        }

        .field-label-active {
          top: 3px;
          transform: translateY(0);
          font-size: 11px;
        }

        .checkmark {
          display: inline-block;
          animation: checkPop 0.3s ease;
        }

        @keyframes checkPop {
          0% {
            transform: scale(0.5);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </main>
  )
}
