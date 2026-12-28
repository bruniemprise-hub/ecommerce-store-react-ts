import React from 'react'
import { useCategories } from '../hooks/useProducts'

interface CategoryFilterProps {
  selected: string
  onChange: (category: string) => void
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ selected, onChange }) => {
  const { data: categories = [], isLoading } = useCategories()
  const all = ['all', ...categories]

  const labels: Record<string, string> = {
    all:                 'Todos',
    "electronics":       'Eletronicos',
    "jewelery":          'Joias',
    "men's clothing":    'Roupas Masc.',
    "women's clothing":  'Roupas Fem.',
  }

  if (isLoading) {
    return (
      <div className="flex gap-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-8 w-24 animate-pulse rounded-full bg-gray-800" />
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-wrap gap-2">
      {all.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            selected === cat
              ? 'bg-blue-600 text-white'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
          }`}
        >
          {labels[cat] ?? cat}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter
