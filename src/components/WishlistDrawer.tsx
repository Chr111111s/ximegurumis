import { useEffect } from 'react'
import type { Product } from '../types'
import { ProductImage } from './ProductImage'

const formatPrice = (n: number) => '$' + n.toLocaleString('es-MX')

interface Props {
  open: boolean
  onClose: () => void
  products: Product[]
  wishlist: string[]
  toggleWish: (id: string) => void
  openProduct: (p: Product) => void
}

export function WishlistDrawer({ open, onClose, products, wishlist, toggleWish, openProduct }: Props) {
  const items = products.filter((p) => wishlist.includes(p.id))

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <>
      <div
        className={['fixed inset-0 z-[80] transition-opacity duration-300 cursor-pointer', open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'].join(' ')}
        style={{ background: 'rgba(30,26,23,0.4)', backdropFilter: 'blur(4px)' }}
        onClick={onClose}
      />
      <aside
        className={['fixed top-0 right-0 bottom-0 z-[81] flex flex-col bg-bg transition-transform duration-[350ms]', open ? 'translate-x-0' : 'translate-x-full'].join(' ')}
        style={{ width: 'min(400px,100vw)', boxShadow: '-8px 0 40px rgba(30,26,23,0.12)', transitionTimingFunction: 'cubic-bezier(0.22,1,0.36,1)' }}
        aria-hidden={!open}
        aria-label="Lista de deseos"
      >
        <div className="flex justify-between items-start px-6 pt-7 pb-5 border-b border-border">
          <div>
            <span className="inline-block mb-1.5" style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-ink-soft)' }}>
              favoritos
            </span>
            <h3 className="m-0 leading-none tracking-[-0.02em] font-normal" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.7rem' }}>
              tu wishlist
            </h3>
          </div>
          <button className="w-[42px] h-[42px] rounded-full border border-transparent bg-transparent text-ink text-xl flex items-center justify-center cursor-pointer transition-all hover:bg-bg-alt hover:border-border" onClick={onClose} aria-label="Cerrar">×</button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="text-center py-12 px-6" style={{ color: 'var(--color-ink-soft)' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.2rem' }}>aún no guardas favoritos</span>
              <p className="mt-3 text-sm">Toca el ♡ en cualquier amigurumi para guardarlo aquí.</p>
            </div>
          ) : (
            items.map((p) => (
              <div key={p.id} className="flex items-center gap-4 px-6 py-3.5 cursor-pointer transition-colors hover:bg-bg-alt" onClick={() => { onClose(); openProduct(p) }}>
                {/* Thumb with real image */}
                <div className="w-[72px] h-[72px] flex-shrink-0 rounded-[14px] overflow-hidden relative bg-bg-alt">
                  <ProductImage product={p} fill rounded={0} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-ink truncate">{p.name}</div>
                  <div className="text-xs mt-0.5 truncate" style={{ color: 'var(--color-ink-soft)' }}>{p.category}</div>
                  <div className="text-[13px] mt-1" style={{ fontFamily: 'var(--font-mono)' }}>{formatPrice(p.price)}</div>
                </div>
                <button
                  className="w-[38px] h-[38px] rounded-full border border-transparent bg-transparent text-ink text-xl flex items-center justify-center cursor-pointer flex-shrink-0 transition-all hover:bg-bg-alt hover:border-border"
                  aria-label="Quitar de favoritos"
                  onClick={(e) => { e.stopPropagation(); toggleWish(p.id) }}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  )
}
