import { useState, useMemo, type RefObject } from 'react'
import type { Product } from '../types'
import { ProductImage } from './ProductImage'
import { HeartIcon, SearchIcon } from './Icons'

const CATEGORIES = ['Todos', 'Animalitos', 'Personajes', 'Ramos', 'Llaveros', 'Personalizados']
const formatPrice = (n: number) => '$' + n.toLocaleString('es-MX')

interface CatalogProps {
  products: Product[]
  onOpen: (p: Product) => void
  wishlist: string[]
  toggleWish: (id: string) => void
  searchRef?: RefObject<HTMLInputElement | null>
}

export function Catalog({ products, onOpen, wishlist, toggleWish, searchRef }: CatalogProps) {
  const [cat, setCat] = useState('Todos')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => products.filter((p) => {
    const matchCat = cat === 'Todos' || p.category === cat
    const matchQ = !query.trim() ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    return matchCat && matchQ
  }), [cat, query, products])

  return (
    <section id="catalogo" className="py-[clamp(72px,10vw,128px)]">
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-12">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end mb-[clamp(40px,6vw,72px)]">
          <div>
            <span className="inline-block mb-3.5" style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-ink-soft)' }}>
              № 01 · catálogo
            </span>
            <h2 className="font-normal leading-[1.0] tracking-[-0.02em] text-ink" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem,5vw,4rem)' }}>
              encuentra<br /><em>tu favorito</em>
            </h2>
          </div>
          <p className="text-[clamp(0.95rem,1.2vw,1.05rem)] leading-[1.7] max-w-[380px] self-end" style={{ color: 'var(--color-ink-soft)' }}>
            Piezas listas para enviar y opciones personalizables. Escríbenos por Instagram para pedidos.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 mb-10 flex-wrap">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={[
                  'px-[18px] py-2 rounded-full text-[13px] font-medium tracking-[0.01em] cursor-pointer transition-all duration-200',
                  cat === c
                    ? 'bg-ink text-bg border-[1.5px] border-ink'
                    : 'bg-transparent text-ink-soft border-[1.5px] border-border-mid hover:border-ink hover:text-ink hover:bg-bg-alt',
                ].join(' ')}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative flex items-center min-w-[200px]">
            <span className="absolute left-3.5 text-ink-soft pointer-events-none"><SearchIcon /></span>
            <input
              ref={searchRef}
              type="text"
              placeholder="Buscar amigurumi..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Buscar productos"
              className="w-full h-[42px] pl-10 pr-9 rounded-full border-[1.5px] border-border-mid bg-card text-sm text-ink outline-none transition-colors focus:border-ink placeholder:text-ink-xsoft"
              style={{ fontFamily: 'var(--font-sans)' }}
            />
            {query && (
              <button className="absolute right-3 text-ink-soft text-lg leading-none px-1 cursor-pointer hover:text-ink bg-transparent border-none" onClick={() => setQuery('')} aria-label="Limpiar">×</button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20" style={{ color: 'var(--color-ink-soft)' }}>
            <span className="text-[1.4rem]" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>no encontramos nada con ese nombre</span>
            <p className="mt-3 text-sm">Prueba otra categoría o pídelo personalizado.</p>
          </div>
        ) : (
          <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(220px,100%),1fr))' }}>
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onOpen={() => onOpen(p)} wished={wishlist.includes(p.id)} toggleWish={() => toggleWish(p.id)} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

interface CardProps {
  product: Product
  onOpen: () => void
  wished: boolean
  toggleWish: () => void
}

function ProductCard({ product, onOpen, wished, toggleWish }: CardProps) {
  return (
    <article
      className="bg-card rounded-[22px] overflow-hidden border border-border cursor-pointer flex flex-col group transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-hover)] hover:border-border-mid"
      onClick={onOpen}
    >
      {/* Square image area — best fit for both portrait & landscape photos */}
      <div className="relative aspect-square overflow-hidden bg-bg-alt">
        <ProductImage product={product} fill />

        <button
          className={[
            'absolute top-3 right-3 w-[34px] h-[34px] rounded-full border backdrop-blur-sm flex items-center justify-center cursor-pointer transition-all duration-200 z-10',
            wished
              ? 'text-[#D4718A] bg-white border-[rgba(212,113,138,0.3)]'
              : 'text-ink-soft bg-[rgba(251,248,245,0.88)] border-[rgba(251,248,245,0.6)] hover:text-[#D4718A] hover:bg-white',
          ].join(' ')}
          aria-label="Agregar a favoritos"
          onClick={(e) => { e.stopPropagation(); toggleWish() }}
        >
          <HeartIcon filled={wished} />
        </button>

        <span
          className="absolute bottom-3 left-3 px-3 py-[5px] rounded-full bg-[rgba(251,248,245,0.9)] backdrop-blur-sm border border-border text-ink z-10"
          style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase' }}
        >
          {product.category}
        </span>
      </div>

      {/* Body */}
      <div className="px-4 pt-4 pb-4 flex flex-col gap-2.5 flex-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-medium leading-[1.2] tracking-[-0.01em] text-ink flex-1" style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
            {product.name}
          </h3>
          <span className="whitespace-nowrap font-medium text-ink flex-shrink-0" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', letterSpacing: '0.02em' }}>
            {formatPrice(product.price)}
          </span>
        </div>
        <button
          className="self-start flex items-center gap-1 text-[11px] font-semibold tracking-[0.06em] uppercase bg-transparent border-none cursor-pointer transition-all duration-200 text-ink-soft group-hover:text-ink p-0 mt-auto"
          style={{ fontFamily: 'var(--font-sans)' }}
          onClick={(e) => { e.stopPropagation(); onOpen() }}
        >
          Ver detalles →
        </button>
      </div>
    </article>
  )
}
