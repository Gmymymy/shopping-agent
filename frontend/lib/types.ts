export interface Product {
  name: string
  brand: string
  category: string
  price: number
  tags: string[]
  image_url: string
  score?: number
}

export interface PlatformPrice {
  platform: string
  price: number
  coupon: number
  shipping: string
  delivery: string
  url: string
}

export interface PriceHistory {
  date: string
  price: number
}

export interface PriceComparison {
  product_name: string
  platforms: PlatformPrice[]
  history: PriceHistory[]
  lowest_price: number
  note: string
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  products?: Product[]
  priceComparison?: PriceComparison
  imagePreview?: string
}

export interface Filter {
  key: string
  label: string
  value: string | number
}
