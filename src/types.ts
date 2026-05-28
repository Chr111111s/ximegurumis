export interface Product {
  id: string
  name: string
  price: number
  category: string
  tone: 'sage' | 'rose' | 'lilac' | 'cream' | 'blush'
  no: string
  image: string | null
  description: string
  size: string
  featured: boolean
}

export type Category = string

export interface Palette {
  rose: string
  lilac: string
  cream: string
  sage: string
  blush: string
}
