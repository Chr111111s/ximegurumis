import { useEffect } from 'react'
import type { Product } from '../types'
import { ProductImage } from './ProductImage'
import { HeartIcon, InstagramIcon } from './Icons'

const formatPrice = (n: number) => '$' + n.toLocaleString('es-MX')

const TONE_ACCENT: Record<string, string> = {
  sage:  '#4E8047',
  rose:  '#C4506E',
  lilac: '#7A5BAA',
  cream: '#B8822E',
  blush: '#B46550',
}

interface Props {
  product: Product | null
  onClose: () => void
  wished: boolean
  toggleWish: () => void
}

export function ProductModal({ product, onClose, wished, toggleWish }: Props) {
  useEffect(() => {
    if (!product) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  if (!product) return null

  const accent = TONE_ACCENT[product.tone] ?? TONE_ACCENT.rose
  const igMsg = encodeURIComponent(
    `¡Hola Xime! Me interesa el amigurumi "${product.name}" (${formatPrice(product.price)}). ¿Sigue disponible? ✨`
  )

  return (
    /* Backdrop — bottom-sheet on mobile, centered on desktop */
    <div
      className="fixed inset-0 z-[100] flex items-end md:items-center justify-center md:p-6"
      style={{ background: 'rgba(10,8,7,0.68)', backdropFilter: 'blur(16px)', animation: 'fadeIn 0.2s ease' }}
      onClick={onClose}
    >
      <div
        className="
          w-full max-w-[920px] relative overflow-hidden
          rounded-t-[32px] md:rounded-[32px]
          flex flex-col md:flex-row
          max-h-[94vh] md:h-[min(600px,88vh)]
        "
        style={{
          background: '#FFFFFF',
          boxShadow: '0 -8px 48px rgba(0,0,0,0.1), 0 32px 80px rgba(0,0,0,0.25)',
          animation: 'slideUp 0.32s cubic-bezier(0.22,1,0.36,1)',
        }}
        onClick={(e) => e.stopPropagation()}
      >

        {/* Drag indicator — mobile only */}
        <div
          className="md:hidden absolute top-3 left-1/2 -translate-x-1/2 z-20"
          style={{ width: 36, height: 4, borderRadius: 999, background: 'rgba(0,0,0,0.13)' }}
        />

        {/* ── Close button ── */}
        <button
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-105 active:scale-95"
          style={{
            background: 'rgba(255,255,255,0.92)',
            border: '1px solid rgba(0,0,0,0.1)',
            color: '#555',
            fontSize: '18px',
            lineHeight: 1,
            boxShadow: '0 2px 10px rgba(0,0,0,0.12)',
            backdropFilter: 'blur(4px)',
          }}
          onClick={onClose}
          aria-label="Cerrar"
        >
          ×
        </button>

        {/* ── Left: Image ── */}
        <div
          className="relative flex-shrink-0 overflow-hidden
                     h-[72vw] min-h-[260px] max-h-[380px]
                     md:h-auto md:max-h-none md:w-[43%]
                     rounded-t-[32px] md:rounded-t-[32px] md:rounded-r-none md:rounded-bl-[32px]"
        >
          <ProductImage product={product} fill />

          {/* Category badge */}
          <span
            className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full backdrop-blur-sm"
            style={{
              fontFamily: 'var(--font-mono)', fontSize: 9,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              background: 'rgba(255,255,255,0.9)',
              border: `1px solid ${accent}40`,
              color: accent,
            }}
          >
            {product.category}
          </span>
        </div>

        {/* ── Right: Info ── */}
        <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FFFFFF' }}>

          {/* Tonal accent stripe */}
          <div
            style={{
              height: 3, flexShrink: 0,
              background: `linear-gradient(90deg, ${accent} 0%, ${accent}60 100%)`,
            }}
          />

          {/* Scrollable info */}
          <div className="flex-1 overflow-y-auto px-6 py-5 md:px-8 md:py-6 flex flex-col gap-4">

            {/* Header */}
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#A09488' }}>
                № {product.no}
              </span>
              <h2
                className="mt-1.5 font-medium leading-[1.0] tracking-[-0.025em]"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem,3vw,2.3rem)', color: '#1A1510' }}
              >
                {product.name}
              </h2>
            </div>

            {/* Price + wishlist */}
            <div
              className="flex items-center justify-between gap-3 pb-4"
              style={{ borderBottom: '1px solid rgba(0,0,0,0.07)' }}
            >
              <span
                className="font-normal leading-none"
                style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: accent }}
              >
                {formatPrice(product.price)}
              </span>
              <button
                className={[
                  'inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium cursor-pointer transition-all flex-shrink-0',
                  wished ? 'text-[#C4506E]' : 'text-[#888] hover:text-[#C4506E]',
                ].join(' ')}
                style={{
                  border: wished ? '1px solid rgba(196,80,110,0.25)' : '1px solid rgba(0,0,0,0.1)',
                  background: wished ? 'rgba(196,80,110,0.06)' : 'transparent',
                  fontFamily: 'var(--font-sans)',
                }}
                onClick={toggleWish}
              >
                <HeartIcon filled={wished} />
                {wished ? 'Guardado' : 'Guardar'}
              </button>
            </div>

            {/* Description */}
            <p className="text-[0.92rem] leading-[1.78]" style={{ color: '#6B6460' }}>
              {product.description}
            </p>

            {/* Specs */}
            <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.07)' }}>
              <div className="flex items-baseline gap-3 px-5 py-3">
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#A09488', minWidth: 60, flexShrink: 0 }}>
                  Tamaño
                </span>
                <span style={{ fontSize: 13, color: '#1A1510' }}>{product.size}</span>
              </div>
              <div
                className="flex items-baseline gap-3 px-5 py-3"
                style={{ background: '#F9F8F7', borderTop: '1px solid rgba(0,0,0,0.05)' }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#A09488', minWidth: 60, flexShrink: 0 }}>
                  Pedido
                </span>
                <span style={{ fontSize: 13, color: '#1A1510' }}>Por Instagram o en persona</span>
              </div>
            </div>

          </div>

          {/* ── Pinned CTA ── */}
          <div
            className="flex-shrink-0 px-6 py-5 md:px-8"
            style={{ borderTop: '1px solid rgba(0,0,0,0.07)', background: '#FFFFFF' }}
          >
            <a
              href={`https://www.instagram.com/xime_gurumis?text=${igMsg}`}
              target="_blank"
              rel="noopener"
              className="flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl text-[14px] font-semibold tracking-[0.01em] no-underline transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              style={{
                background: '#1A1510',
                color: '#FFFFFF',
                boxShadow: '0 4px 20px rgba(30,26,23,0.22)',
              }}
            >
              <InstagramIcon />
              Hacer pedido por Instagram
            </a>
            <p
              className="text-center mt-3"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B8AFA8' }}
            >
              Envío a toda la república · Paquetería asegurada
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}
