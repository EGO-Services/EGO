interface HeroShimmerLine {
  text: string
  isAccent?: boolean
}

interface HeroShimmerProps {
  lines: HeroShimmerLine[]
  className?: string
}

const shimmerKeyframes = `
  @keyframes hero-shimmer-pass {
    0%   { background-position: 180% center; opacity: 0; }
    5%   { opacity: 1; }
    30%  { background-position: -180% center; opacity: 1; }
    35%  { opacity: 0; background-position: -180% center; }
    36%  { background-position: 180% center; }
    100% { background-position: 180% center; opacity: 0; }
  }
`

export function HeroShimmer({ lines, className = '' }: HeroShimmerProps) {
  return (
    <h1
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 700,
        fontSize: 'clamp(48px, 7vw, 88px)',
        lineHeight: 1.08,
        letterSpacing: '-0.03em',
        margin: 0,
        padding: 0,
        gap: '4px',
      }}
    >
      <style>{shimmerKeyframes}</style>

      {lines.map((line, i) => (
        <span
          key={i}
          style={{
            display: 'inline-block',
            position: 'relative',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              backgroundImage: line.isAccent
                ? 'linear-gradient(135deg, #F4F0F1 0%, #C0004E 100%)'
                : 'linear-gradient(90deg, #FFFFFF 0%, #F4F0F1 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: line.isAccent ? '#C0004E' : '#F4F0F1',
            }}
          >
            {line.text}
          </span>
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              display: 'inline-block',
              whiteSpace: 'nowrap',
              fontFamily: 'inherit',
              fontSize: 'inherit',
              fontWeight: 'inherit',
              letterSpacing: 'inherit',
              lineHeight: 'inherit',
              backgroundImage: line.isAccent
                ? 'linear-gradient(90deg, transparent 0%, transparent 30%, rgba(255,255,255,0.9) 50%, transparent 70%, transparent 100%)'
                : 'linear-gradient(90deg, transparent 0%, transparent 25%, #C0004E 45%, rgba(255,255,255,0.95) 50%, #C0004E 55%, transparent 75%, transparent 100%)',
              backgroundSize: '200% 100%',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent',
              animation: 'hero-shimmer-pass 8s ease-in-out infinite',
              animationDelay: `${1.5 + i * 0.4}s`,
              pointerEvents: 'none',
            }}
          >
            {line.text}
          </span>
        </span>
      ))}
    </h1>
  )
}