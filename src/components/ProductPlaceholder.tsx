import type { Product, Palette } from '../types'

const TONE_COLORS: Record<string, string> = {
  sage: '#A2C19A',
  rose: '#F2C0D4',
  lilac: '#C4B0E2',
  cream: '#FDDEC8',
  blush: '#F5D4C8',
}

interface Props {
  product: Pick<Product, 'id' | 'name' | 'no' | 'category' | 'tone'>
  palette?: Palette
  rounded?: number
  showLabel?: boolean
}

export function ProductPlaceholder({ product, rounded = 20, showLabel = true }: Props) {
  const bg = TONE_COLORS[product.tone] || TONE_COLORS.rose

  const adjustLightness = (hex: string, delta: number) => {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v + delta * 255)))
    return `rgb(${clamp(r)}, ${clamp(g)}, ${clamp(b)})`
  }

  const stripe = adjustLightness(bg, -0.08)
  const ink = adjustLightness(bg, -0.42)
  const patId = `dots-${product.id}`

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: bg,
        borderRadius: rounded,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(14px, 4%, 28px)',
        color: ink,
        boxSizing: 'border-box',
      }}
    >
      {/* Dot pattern */}
      <svg aria-hidden style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.3 }}>
        <defs>
          <pattern id={patId} width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill={stripe} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patId})`} />
      </svg>

      {/* Yarn wave decoration */}
      <svg aria-hidden viewBox="0 0 200 200" preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.55 }}
      >
        <path d="M-10 145 Q 55 85 105 135 T 215 115" stroke={stripe} strokeWidth="1.3" fill="none" />
        <path d="M-10 168 Q 65 115 115 155 T 218 138" stroke={stripe} strokeWidth="0.8" fill="none" strokeDasharray="2 5" />
      </svg>

      {/* Top meta */}
      {showLabel && (
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.65 }}>
            № {product.no}
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.4 }}>
            photo soon
          </span>
        </div>
      )}

      {/* Name center */}
      <div style={{ position: 'relative', textAlign: 'center', padding: '0 6%' }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontStyle: 'italic',
          fontWeight: 400,
          fontSize: 'clamp(1.4rem, 4.2vw, 2.2rem)',
          lineHeight: 1.05,
          letterSpacing: '-0.015em',
          color: ink,
        }}>
          {product.name.toLowerCase()}
        </div>
      </div>

      {/* Category bottom */}
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.55 }}>
          {product.category}
        </span>
      </div>
    </div>
  )
}
