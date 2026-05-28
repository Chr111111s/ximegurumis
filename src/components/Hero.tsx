import type { Product } from '../types'
import { ProductImage } from './ProductImage'

interface Props {
  products: Product[]
  onCTA: () => void
}

export function Hero({ products, onCTA }: Props) {
  const featured = products.filter((p) => p.featured)
  const main = featured[0]

  return (
    <section
      className="relative overflow-hidden"
      id="top"
      style={{ paddingTop: 'clamp(48px,9vh,100px)', paddingBottom: 'clamp(48px,9vh,100px)' }}
    >
      {/* ── Background decoration ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'radial-gradient(circle, rgba(30,26,23,0.045) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '-20%', right: '-15%',
            width: '55vw', height: '55vw',
            maxWidth: 600, maxHeight: 600,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(242,192,212,0.38) 0%, transparent 65%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-15%', left: '-8%',
            width: '42vw', height: '42vw',
            maxWidth: 460, maxHeight: 460,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(162,193,154,0.22) 0%, transparent 65%)',
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-[clamp(32px,6vw,80px)] items-center">

          {/* ── Copy ── */}
          <div>

            {/* Tag */}
            <div
              className="inline-flex items-center gap-2.5 mb-6"
              style={{
                fontFamily: 'var(--font-mono)', fontSize: 10,
                letterSpacing: '0.2em', textTransform: 'uppercase',
                color: 'var(--color-ink-soft)',
                animation: 'fadeSlideUp 0.5s ease 0s backwards',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--color-rose)' }} />
              <span>Hecho a mano · Cuernavaca, MX</span>
            </div>

            {/* Headline */}
            <h1
              className="font-normal leading-[0.92] tracking-[-0.035em] text-ink"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3.4rem,9vw,6.5rem)',
                animation: 'fadeSlideUp 0.55s ease 0.08s backwards',
              }}
            >
              tejidos<br /><em>con calma,</em><br />con cariño.
            </h1>

            {/* ── Mobile product card ── */}
            {main && (
              <div
                className="md:hidden"
                style={{
                  margin: '36px auto',
                  display: 'flex',
                  justifyContent: 'center',
                  animation: 'fadeSlideUp 0.65s ease 0.18s backwards',
                }}
              >
                <div style={{
                  position: 'relative',
                  width: 'min(62vw, 218px)',
                  aspectRatio: '3 / 4',
                  borderRadius: 32,
                  overflow: 'hidden',
                  boxShadow: '0 32px 72px rgba(30,26,23,0.24), 0 8px 20px rgba(30,26,23,0.1)',
                  transform: 'rotate(-2deg)',
                }}>
                  <ProductImage product={main} fill />
                </div>
              </div>
            )}

            {/* Description */}
            <p
              className="leading-[1.75] mb-8"
              style={{
                fontSize: 'clamp(0.95rem,1.3vw,1.1rem)',
                color: 'var(--color-ink-soft)',
                maxWidth: 440,
                animation: 'fadeSlideUp 0.5s ease 0.28s backwards',
              }}
            >
              Piezas únicas de amigurumi creadas punto por punto. Cada una nace de horas de
              trabajo, hilo de algodón premium y la idea de que un detalle pequeño puede
              hacerle el día a alguien.
            </p>

            {/* CTAs */}
            <div
              className="flex items-center gap-3 flex-wrap"
              style={{ animation: 'fadeSlideUp 0.5s ease 0.36s backwards' }}
            >
              <button
                className="inline-flex items-center gap-2 px-7 py-[15px] rounded-full bg-ink text-bg border border-ink text-sm font-semibold cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-8px_rgba(30,26,23,0.38)] active:scale-[0.97]"
                onClick={onCTA}
              >
                Ver catálogo
              </button>
              <a
                className="inline-flex items-center gap-2 px-7 py-[15px] rounded-full bg-transparent text-ink border border-border-mid text-sm font-semibold no-underline transition-all hover:border-ink hover:bg-bg-alt"
                href="#contacto"
              >
                Contacto →
              </a>
            </div>

            {/* Stats */}
            
          </div>

          {/* ── Desktop art — hidden on mobile ── */}
          <div className="max-md:hidden hero-art">
            <div className="hero-art-main">
              {main && <ProductImage product={main} fill />}
            </div>
            <div className="hero-art-aside">
              {featured[1] && <ProductImage product={featured[1]} fill />}
            </div>
            <span
              className="hero-tag"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.2em', whiteSpace: 'nowrap' }}
            >
              NEW · 2026
            </span>
          </div>

        </div>
      </div>
    </section>
  )
}
