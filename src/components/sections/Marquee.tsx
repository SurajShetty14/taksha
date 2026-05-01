'use client'

const ITEMS = [
  'AI Development',
  'Brand Building', 
  'SaaS Products',
  'Web Design',
  'Data & BI',
  'Digital Marketing',
  'Automation',
  'UI/UX Design',
]

function Row({ reverse = false }: { reverse?: boolean }) {
  const content = [...ITEMS, ...ITEMS, ...ITEMS]

  return (
    <div style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          width: 'max-content',
          animation: `marquee${reverse ? 'Reverse' : ''} ${reverse ? '28s' : '32s'} linear infinite`,
          willChange: 'transform',
        }}
      >
        {content.map((item, index) => (
          <span
            key={`${item}-${index}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0',
            }}
          >
            {/* Text */}
            <span
              style={{
                color: '#555555',
                fontSize: '12px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                fontFamily: 'Satoshi, Inter, sans-serif',
                fontWeight: '500',
                padding: '0 20px',
                transition: 'color 0.3s ease',
              }}
            >
              {item}
            </span>

            {/* Diamond separator — NOT the letter T */}
            <span
              style={{
                display: 'inline-block',
                width: '7px',
                height: '7px',
                margin: '0 16px',
                backgroundColor: '#FF6B00',
                transform: 'rotate(45deg)',
                flexShrink: 0,
                opacity: 1.0,
              }}
            />
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <section
      style={{
        background: '#0A0A0A',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        overflow: 'hidden',
        padding: '16px 0',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      <Row />
      <Row reverse />

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes marqueeReverse {
          0% { transform: translateX(-33.333%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  )
}
