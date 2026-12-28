import React, { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Navbar          from './components/Navbar'
import CategoryFilter  from './components/CategoryFilter'
import ProductCard     from './components/ProductCard'
import ProductModal    from './components/ProductModal'
import CartSidebar     from './components/CartSidebar'
import { useProducts } from './hooks/useProducts'
import type { Product } from './hooks/useProducts'

const queryClient = new QueryClient()

function Store() {
  const [category, setCategory] = useState('all')
  const [search, setSearch]     = useState('')
  const [selected, setSelected] = useState<Product | null>(null)

  const { data: products = [], isLoading, isError } = useProducts(category)

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar search={search} onSearch={setSearch} />

      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Filters */}
        <div className="mb-8">
          <h1 className="mb-4 text-2xl font-bold text-white">
            Produtos
            {!isLoading && (
              <span className="ml-2 text-base font-normal text-gray-400">
                ({filtered.length} encontrados)
              </span>
            )}
          </h1>
          <CategoryFilter selected={category} onChange={setCategory} />
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-2xl border border-gray-800 bg-gray-900"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {isError && (
          <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
            <span className="text-5xl">⚠️</span>
            <p className="text-lg font-semibold text-red-400">
              Erro ao carregar produtos
            </p>
            <p className="text-sm text-gray-500">
              Verifique sua conexao e tente novamente.
            </p>
          </div>
        )}

        {/* Empty */}
        {!isLoading && !isError && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
            <span className="text-5xl">🔍</span>
            <p className="text-lg font-semibold text-gray-300">
              Nenhum produto encontrado
            </p>
            <p className="text-sm text-gray-500">
              Tente outro termo ou categoria.
            </p>
          </div>
        )}

        {/* Grid */}
        {!isLoading && !isError && filtered.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={setSelected}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelected(null)}
        />
      )}

      {/* Cart */}
      <CartSidebar />
    </div>
  )
}

const App: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <Store />
  </QueryClientProvider>
)

export default App
