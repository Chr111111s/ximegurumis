import { useState, useEffect } from 'react'
import { HeartIcon, SearchIcon, InstagramIcon } from './Icons'

interface Props {
  wishlistCount: number
  onWishlistOpen: () => void
  onSearchFocus: () => void
}

const LINKS = [
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Contacto', href: '#contacto' },
]

export function Navbar({ wishlistCount, onWishlistOpen, onSearchFocus }: Props) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-400"
      style={{
        backdropFilter: 'blur(24px) saturate(150%)',
        WebkitBackdropFilter: 'blur(24px) saturate(150%)',
        background: scrolled ? 'rgba(251,248,245,0.82)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
      }}
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-12 flex items-center justify-between py-[18px] gap-6">

        {/* Logo */}
        <a href="#top" className="flex items-baseline gap-2 no-underline text-ink">
          <span
            className="text-[1.55rem] leading-none tracking-[-0.025em]"
            style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400 }}
          >
            ximegurumis
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-rose inline-block mb-0.5" />
        </a>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-9">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link text-[13.5px] font-medium tracking-[0.01em] text-ink no-underline py-1 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <button
            className="w-[42px] h-[42px] rounded-full border border-transparent bg-transparent text-ink flex items-center justify-center cursor-pointer transition-all hover:bg-bg-alt hover:border-border"
            aria-label="Buscar"
            onClick={onSearchFocus}
          >
            <SearchIcon />
          </button>
          <button
            className="relative w-[42px] h-[42px] rounded-full border border-transparent bg-transparent text-ink flex items-center justify-center cursor-pointer transition-all hover:bg-bg-alt hover:border-border"
            aria-label="Favoritos"
            onClick={onWishlistOpen}
          >
            <HeartIcon />
            {wishlistCount > 0 && (
              <span
                className="absolute top-0.5 right-0.5 w-[18px] h-[18px] rounded-full bg-rose text-ink text-[9px] font-bold flex items-center justify-center border-[1.5px] border-bg"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {wishlistCount}
              </span>
            )}
          </button>
          <a
            className="w-[42px] h-[42px] rounded-full border border-transparent bg-transparent text-ink flex items-center justify-center no-underline transition-all hover:bg-bg-alt hover:border-border"
            aria-label="Instagram"
            href="https://www.instagram.com/xime_gurumis"
            target="_blank"
            rel="noopener"
          >
            <InstagramIcon />
          </a>
        </div>
      </div>
    </header>
  )
}
