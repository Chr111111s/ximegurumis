import type { Product } from '../types'
import { ProductPlaceholder } from './ProductPlaceholder'

/* Truly landscape photos (width > height). Everything else is portrait → object-cover. */
const LANDSCAPE = new Set([
  '/media/parejita_perros_salchicha.webp', // 1179x854
])

const TONE_BG: Record<string, string> = {
  sage:  '#A2C19A',
  rose:  '#F2C0D4',
  lilac: '#C4B0E2',
  cream: '#FDDEC8',
  blush: '#F5D4C8',
}

interface Props {
  product: Product
  rounded?: number
  /**
   * fill=true → position:absolute inset:0 (for absolutely-positioned parent containers)
   * fill=false → width/height 100% (for flex/grid children)
   */
  fill?: boolean
  /**
   * forceContain=true → always object-contain (use in modal to show full image)
   * forceContain=false → auto: landscape→contain, portrait→cover
   */
  forceContain?: boolean
}

export function ProductImage({ product, rounded = 0, fill = false, forceContain = false }: Props) {
  const { image, tone } = product
  const bg = TONE_BG[tone] ?? TONE_BG.rose
  const isLandscape = image ? LANDSCAPE.has(image) : false
  const useContain = forceContain || isLandscape

  const wrapStyle: React.CSSProperties = fill
    ? { position: 'absolute', inset: 0, borderRadius: rounded, overflow: 'hidden', background: bg }
    : { width: '100%', height: '100%', borderRadius: rounded, overflow: 'hidden', background: bg, display: 'block' }

  if (!image) {
    return (
      <div style={wrapStyle}>
        <ProductPlaceholder product={product} rounded={0} showLabel />
      </div>
    )
  }

  return (
    <div style={wrapStyle}>
      <img
        src={image}
        alt={product.name}
        loading="lazy"
        style={{
          width: '100%',
          height: '100%',
          objectFit: useContain ? 'contain' : 'cover',
          /* Slightly above center so amigurumi heads are always in frame */
          objectPosition: useContain ? 'center center' : 'center 15%',
          display: 'block',
          padding: useContain ? '12px' : 0,
        }}
      />
    </div>
  )
}
