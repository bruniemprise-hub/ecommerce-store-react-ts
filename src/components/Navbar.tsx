import React from 'react'
import useCartStore from '../store/useCartStore'

interface NavbarProps {
  search:    string
  onSearch:  (value: string) => void
}

const Navbar: React.FC<NavbarProps> = ({ search, onSearch }) => {
  const totalItems = useCartStore((s) => s.totalItems)
  const toggleCart = useCartStore((s) => s.toggleCart)
  const count      = totalItems()

  return (
    <header className="sticky top-0 z-30 border-b border-gray-800 bg-gray-950/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        {/* Brand */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-2xl">🛍️</span>
          <span className="text-lg font-bold text-white hidden sm:block">DevStore</span>
        </div>

        {/* Search */}
        <div className="flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Buscar produtos..."
            className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
          />
        </div>

        {/* Cart Button */}
        <button
          onClick={toggleCart}
          className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gray-800 text-white transition-colors hover:bg-gray-700"
          title="Carrinho"
        >
          🛒
          {count > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-xs font-bold text-white">
              {count > 99 ? '99+' : count}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}

export default Navbar
