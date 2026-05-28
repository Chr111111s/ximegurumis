import { useState, useRef, useCallback, useEffect } from 'react'
import type { Product } from './types'
import productsData from './data/products.json'

import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Catalog } from './components/Catalog'
import { ProductModal } from './components/ProductModal'
import { InstagramStrip } from './components/InstagramStrip'
import { Footer } from './components/Footer'
import { WishlistDrawer } from './components/WishlistDrawer'

const PRODUCTS = productsData.products as Product[]
const STORAGE_KEY = 'xime-wishlist'

function loadWishlist(): string[] {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') }
  catch { return [] }
}

export default function App() {
  const [wishlist, setWishlist] = useState<string[]>(loadWishlist)
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const searchRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist))
  }, [wishlist])

  const toggleWish = useCallback((id: string) => {
    setWishlist((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }, [])

  const scrollToCatalog = () => {
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
  }

  const focusSearch = () => {
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
    setTimeout(() => searchRef.current?.focus(), 400)
  }

  return (
    <>
      <Navbar
        wishlistCount={wishlist.length}
        onWishlistOpen={() => setDrawerOpen(true)}
        onSearchFocus={focusSearch}
      />

      <main>
        <Hero products={PRODUCTS} onCTA={scrollToCatalog} />
        <Catalog
          products={PRODUCTS}
          onOpen={setActiveProduct}
          wishlist={wishlist}
          toggleWish={toggleWish}
          searchRef={searchRef}
        />
        <InstagramStrip products={PRODUCTS} />
      </main>

      <Footer />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        wished={activeProduct ? wishlist.includes(activeProduct.id) : false}
        toggleWish={() => activeProduct && toggleWish(activeProduct.id)}
      />

      <WishlistDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        products={PRODUCTS}
        wishlist={wishlist}
        toggleWish={toggleWish}
        openProduct={(p) => { setDrawerOpen(false); setActiveProduct(p) }}
      />
    </>
  )
}
