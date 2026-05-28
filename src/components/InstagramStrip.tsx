import type { Product } from '../types'
import { ProductImage } from './ProductImage'
import { InstagramIcon } from './Icons'

interface Props {
  products: Product[]
}

export function InstagramStrip({ products }: Props) {
  /* Prefer products with a real image; pad with remaining if needed */
  const withImg = products.filter((p) => p.image)
  const items = [...withImg, ...products.filter((p) => !p.image)].slice(0, 6)

  return (
    <section id="contacto" className="py-[clamp(72px,10vw,128px)] bg-bg-alt">
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-12">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end mb-[clamp(40px,6vw,72px)]">
          <div>
            <span className="inline-block mb-3.5" style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-ink-soft)' }}>
              № 02 · @xime_gurumis
            </span>
            <h2 className="font-normal leading-[1.0] tracking-[-0.02em] text-ink" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem,5vw,4rem)' }}>
              síguenos<br /><em>en instagram</em>
            </h2>
          </div>
          <div className="self-end">
            <a
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-transparent text-ink border border-border-mid text-sm font-semibold no-underline transition-all hover:border-ink hover:bg-bg"
              href="https://www.instagram.com/xime_gurumis"
              target="_blank"
              rel="noopener"
            >
              <InstagramIcon /> Abrir Instagram →
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {items.map((p, i) => (
            <a
              key={p.id + i}
              className="aspect-square rounded-[16px] overflow-hidden relative block group cursor-pointer no-underline"
              href="https://www.instagram.com/xime_gurumis"
              target="_blank"
              rel="noopener"
            >
              <ProductImage product={p} fill />
              <div className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:bg-[rgba(30,26,23,0.45)]">
                <InstagramIcon />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
