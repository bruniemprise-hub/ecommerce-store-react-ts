import React from 'react'
import useCartStore from '../store/useCartStore'

const CartSidebar: React.FC = () => {
  const items          = useCartStore((s) => s.items)
  const isOpen         = useCartStore((s) => s.isOpen)
  const closeCart      = useCartStore((s) => s.closeCart)
  const removeItem     = useCartStore((s) => s.removeItem)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const clearCart      = useCartStore((s) => s.clearCart)
  const totalPrice     = useCartStore((s) => s.totalPrice)

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/60"
        onClick={closeCart}
      />

      {/* Drawer */}
      <aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col border-l border-gray-800 bg-gray-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-800 px-5 py-4">
          <h2 className="text-lg font-bold text-white">
            🛒 Carrinho
            {items.length > 0 && (
              <span className="ml-2 text-sm font-normal text-gray-400">
                ({items.length} {items.length === 1 ? 'item' : 'itens'})
              </span>
            )}
          </h2>
          <button
            onClick={closeCart}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-gray-500">
              <span className="text-5xl">🛍️</span>
              <p className="text-sm">Seu carrinho esta vazio</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-3 rounded-xl border border-gray-800 bg-gray-800/50 p-3"
                >
                  {/* Thumb */}
                  <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-lg bg-white p-1">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex flex-1 flex-col justify-between">
                    <p className="line-clamp-2 text-xs font-medium text-gray-200">
                      {product.title}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white">
                        ${(product.price * quantity).toFixed(2)}
                      </span>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-md bg-gray-700 text-gray-300 hover:bg-gray-600"
                        >
                          −
                        </button>
                        <span className="w-5 text-center text-sm text-white">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-md bg-gray-700 text-gray-300 hover:bg-gray-600"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeItem(product.id)}
                          className="ml-1 flex h-6 w-6 items-center justify-center rounded-md bg-red-900/50 text-red-400 hover:bg-red-800/60"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-800 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Subtotal</span>
              <span className="text-lg font-bold text-white">
                ${totalPrice().toFixed(2)}
              </span>
            </div>
            <button className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500">
              Finalizar Compra
            </button>
            <button
              onClick={clearCart}
              className="w-full rounded-xl py-2 text-sm text-gray-400 hover:text-red-400 transition-colors"
            >
              Limpar Carrinho
            </button>
          </div>
        )}
      </aside>
    </>
  )
}

export default CartSidebar
