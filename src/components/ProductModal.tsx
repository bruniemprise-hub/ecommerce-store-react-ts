import React, { useEffect, useState } from 'react'
import type { Product } from '../hooks/useProducts'
import useCartStore from '../store/useCartStore'
import StarRating from './StarRating'

interface ProductModalProps {
  product: Product
  onClose: () => void
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const addItem     = useCartStore((s) => s.addItem)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const handleAdd = () => {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="relative w-full max-w-2xl rounded-2xl border border-gray-700 bg-gray-900 shadow-2xl">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
        >
          ✕
        </button>

        <div className="flex flex-col gap-6 p-6 md:flex-row">
          {/* Image */}
          <div className="flex h-56 w-full flex-shrink-0 items-center justify-center rounded-xl bg-white p-6 md:w-56">
            <img
              src={product.image}
              alt={product.title}
              className="h-full w-full object-contain"
            />
          </div>

          {/* Info */}
          <div className="flex flex-1 flex-col">
            <span className="mb-1 text-xs font-medium uppercase tracking-wider text-blue-400">
              {product.category}
            </span>

            <h2 className="mb-3 text-lg font-bold text-white leading-snug">
              {product.title}
            </h2>

            <div className="mb-4">
              <StarRating rate={product.rating.rate} count={product.rating.count} />
            </div>

            <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-400 line-clamp-5">
              {product.description}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-white">
                ${product.price.toFixed(2)}
              </span>
              <button
                onClick={handleAdd}
                className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                  added
                    ? 'bg-green-600 text-white'
                    : 'bg-blue-600 text-white hover:bg-blue-500'
                }`}
              >
                {added ? '✓ Adicionado ao Carrinho' : 'Adicionar ao Carrinho'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
