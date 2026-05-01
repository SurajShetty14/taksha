'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0A0A0A] px-6 text-center">
      <h2 className="text-3xl font-bold text-white" style={{ fontFamily: 'Satoshi, Inter, sans-serif' }}>
        Something went wrong
      </h2>
      <p className="mt-3 max-w-lg text-sm text-[#888888]">{error.message || 'Unexpected application error.'}</p>
      <button
        onClick={reset}
        className="mt-8 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
      >
        Try again
      </button>
    </div>
  )
}
