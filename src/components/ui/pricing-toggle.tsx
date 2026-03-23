import { useState, useRef, useEffect } from 'react'

type Billing = 'monthly' | 'annual'

export function BillingToggle({
  billing,
  onChange
}: {
  billing: Billing,
  onChange: (v: Billing) => void
}) {
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '16px',
    }}>
      <span style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: '14px',
        fontWeight: billing === 'monthly' ? 600 : 400,
        color: billing === 'monthly' ? 'var(--text-primary)' : 'var(--text-secondary)',
        transition: 'color 0.25s ease, font-weight 0.25s ease',
        cursor: 'pointer',
      }}
        onClick={() => onChange('monthly')}
      >
        Mensual
      </span>

      <div
        onClick={() => onChange(billing === 'monthly' ? 'annual' : 'monthly')}
        style={{
          position: 'relative',
          width: '48px',
          height: '26px',
          borderRadius: '9999px',
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.12)',
          cursor: 'pointer',
          transition: 'background 0.25s ease, border-color 0.25s ease',
          ...(billing === 'annual' && {
            background: 'rgba(139,0,48,0.25)',
            borderColor: 'rgba(139,0,48,0.4)',
          }),
        }}
      >
        <div style={{
          position: 'absolute',
          top: '3px',
          left: billing === 'annual' ? '23px' : '3px',
          width: '18px',
          height: '18px',
          borderRadius: '9999px',
          background: billing === 'annual'
            ? 'var(--accent-bright)'
            : 'rgba(255,255,255,0.7)',
          transition: 'left 0.3s cubic-bezier(0.34, 1.4, 0.64, 1), background 0.25s ease',
          boxShadow: billing === 'annual'
            ? '0 0 8px rgba(192,0,78,0.5)'
            : 'none',
        }} />
      </div>

      <span
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '14px',
          fontWeight: billing === 'annual' ? 600 : 400,
          color: billing === 'annual' ? 'var(--text-primary)' : 'var(--text-secondary)',
          transition: 'color 0.25s ease',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
        onClick={() => onChange('annual')}
      >
        Anual
        <span style={{
          fontSize: '11px',
          fontWeight: 600,
          color: billing === 'annual' ? 'var(--accent-bright)' : 'var(--text-secondary)',
          background: billing === 'annual'
            ? 'rgba(139,0,48,0.15)'
            : 'rgba(255,255,255,0.06)',
          border: `1px solid ${billing === 'annual' ? 'rgba(139,0,48,0.3)' : 'rgba(255,255,255,0.08)'}`,
          borderRadius: '9999px',
          padding: '2px 8px',
          transition: 'all 0.25s ease',
        }}>
          Ahorra 15%
        </span>
      </span>
    </div>
  )
}

function AnimatedPrice({
  monthly,
  annual,
  billing,
  prevBilling,
}: {
  monthly: string
  annual: string
  billing: Billing
  prevBilling: Billing | null
}) {
  const [displayBilling, setDisplayBilling] = useState(billing)
  const [animState, setAnimState] = useState<'idle' | 'exit' | 'enter'>('idle')
  const [direction, setDirection] = useState<1 | -1>(1)

  useEffect(() => {
    if (prevBilling === null || prevBilling === billing) return

    const dir = billing === 'annual' ? -1 : 1
    setDirection(dir)
    setAnimState('exit')

    const t1 = setTimeout(() => {
      setDisplayBilling(billing)
      setAnimState('enter')
    }, 180)

    const t2 = setTimeout(() => {
      setAnimState('idle')
    }, 360)

    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [billing])

  const value = displayBilling === 'monthly' ? monthly : annual

  const getTransform = () => {
    if (animState === 'exit') return `translateX(${direction * -24}px)`
    if (animState === 'enter') return `translateX(${direction * 24}px)`
    return 'translateX(0)'
  }

  const getOpacity = () => {
    if (animState === 'idle') return 1
    return 0
  }

  return (
    <div style={{ overflow: 'hidden', display: 'inline-block' }}>
      <span style={{
        display: 'inline-block',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 700,
        fontSize: '32px',
        color: 'var(--text-primary)',
        letterSpacing: '-0.02em',
        lineHeight: 1,
        transform: getTransform(),
        opacity: getOpacity(),
        transition: animState === 'idle'
          ? 'transform 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.25s ease'
          : 'transform 0.18s ease, opacity 0.18s ease',
      }}>
        {value}
      </span>
    </div>
  )
}

export function PricingCard({ plan, billing, prevBilling }: { plan: any, billing: Billing, prevBilling: Billing | null }) {
  return (
    <div className="pricing-card" style={{ position: 'relative' }}>
      {plan.popular && <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'var(--accent-primary)', color: 'white', padding: '4px 12px', borderRadius: '9999px', fontSize: '12px', fontWeight: 600 }}>Mas popular</div>}
      {plan.social && <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'var(--accent-dim)', color: 'white', padding: '4px 12px', borderRadius: '9999px', fontSize: '12px', fontWeight: 600 }}>Redes sociales</div>}
      <h3 style={{ fontSize: '22px', marginBottom: '4px', fontWeight: 700 }}>{plan.name}</h3>
      <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>{plan.description}</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginBottom: '8px' }}>
        <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--text-secondary)', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Mensual
        </span>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
          <AnimatedPrice
            monthly={plan.priceMonthly}
            annual={plan.priceAnnual}
            billing={billing}
            prevBilling={prevBilling}
          />
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            USD/mes
          </span>
        </div>
      </div>

      <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.06)', margin: '4px 0 12px' }} />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Cuota Inicial</span>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>
              {plan.setupMonthly ? `Desde ${plan.setupMonthly} USD` : '—'}
            </span>
          </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: '16px', paddingTop: '16px' }}>
        <div className="pricing-card-content">
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '0' }}>
            {plan.features.map((f: string, fi: number) => (
              <li key={fi} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px', fontSize: '13px', color: f.includes('Redes sociales incluido') ? 'var(--accent-bright)' : 'var(--text-secondary)' }}>
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ flexShrink: 0, marginTop: '2px' }}>
                  <path d="M2.5 7.5L6 11L12.5 4" stroke="var(--accent-bright)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pricing-card-cta">
        <a href="/contacto" style={{ width: '100%', textAlign: 'center', textDecoration: 'none', display: 'block', padding: '12px', borderRadius: '9999px', background: 'var(--accent-primary)', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}>
          {plan.cta}
        </a>
      </div>
    </div>
  )
}
