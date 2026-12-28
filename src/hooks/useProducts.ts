import { useQuery } from '@tanstack/react-query'

export interface ProductRating {
  rate:  number
  count: number
}

export interface Product {
  id:          number
  title:       string
  price:       number
  description: string
  category:    string
  image:       string
  rating:      ProductRating
}

const BASE = 'https://fakestoreapi.com'

async function fetchProducts(category: string): Promise<Product[]> {
  const url =
    category === 'all'
      ? `${BASE}/products`
      : `${BASE}/products/category/${encodeURIComponent(category)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Erro ao carregar produtos')
  return res.json() as Promise<Product[]>
}

async function fetchCategories(): Promise<string[]> {
  const res = await fetch(`${BASE}/products/categories`)
  if (!res.ok) throw new Error('Erro ao carregar categorias')
  return res.json() as Promise<string[]>
}

export function useProducts(category: string) {
  return useQuery<Product[], Error>({
    queryKey: ['products', category],
    queryFn:  () => fetchProducts(category),
    staleTime: 1000 * 60 * 5,
  })
}

export function useCategories() {
  return useQuery<string[], Error>({
    queryKey: ['categories'],
    queryFn:  fetchCategories,
    staleTime: 1000 * 60 * 10,
  })
}
