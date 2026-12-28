import React, { useState } from 'react'
import type { Product } from '../hooks/useProducts'
import useCartStore from '../store/useCartStore'
import StarRating from './StarRating'

interface ProductCardProps {
  product:  Product
  onClick:  (product: Product) => void
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const addItem     = useCartStore((s) => s.addItem)
  const [added, setAdded] = useState(false)

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div
      onClick={() => onClick(product)}
      className="group flex cursor-pointer flex-col rounded-2xl border border-gray-800 bg-gray-900 p-4 shadow transition-all hover:border-blue-600 hover:shadow-blue-900/30"
    >
      {/* Image */}
      <div className="mb-4 flex h-44 items-center justify-center rounded-xl bg-white p-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Category */}
      <span className="mb-1 text-xs font-medium uppercase tracking-wider text-blue-400">
        {product.category}
      </span>

      {/* Title */}
      <h3 className="mb-2 line-clamp-2 flex-1 text-sm font-semibold text-gray-100">
        {product.title}
      </h3>

      {/* Rating */}
      <div className="mb-3">
        <StarRating rate={product.rating.rate} count={product.rating.count} />
      </div>

      {/* Price + Button */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-lg font-bold text-white">
          ${product.price.toFixed(2)}
        </span>
        <button
          onClick={handleAdd}
          className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
            added
              ? 'bg-green-600 text-white'
              : 'bg-blue-600 text-white hover:bg-blue-500'
          }`}
        >
          {added ? '✓ Adicionado' : '+ Carrinho'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
