'use client'
import { Product } from '@/lib/types'
import { ShoppingCart } from 'lucide-react'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border border-gray-200 rounded-xl p-3 flex gap-3 hover:shadow-md transition-shadow bg-white">
      <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 flex items-center justify-center text-2xl">
        {getCategoryEmoji(product.category)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm text-gray-900 line-clamp-2">{product.name}</p>
        <p className="text-xs text-gray-500 mt-0.5">{product.brand}</p>
        <div className="flex items-center justify-between mt-1">
          <span className="text-red-500 font-bold">¥{product.price.toLocaleString()}</span>
          <button className="text-xs bg-orange-500 text-white px-2 py-1 rounded-full flex items-center gap-1 hover:bg-orange-600">
            <ShoppingCart size={10} />
            购买
          </button>
        </div>
        <div className="flex flex-wrap gap-1 mt-1">
          {product.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-xs bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function getCategoryEmoji(category: string) {
  const map: Record<string, string> = {
    '数码': '📱', '服装': '👕', '鞋靴': '👟',
    '家居': '🏠', '美妆': '💄', '玩具': '🎮'
  }
  return map[category] || '🛍️'
}
