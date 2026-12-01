import data from './data/catalogue.json'
import type { Family } from './media'

export type Category = 'olivos' | 'palmeras' | 'yuccas' | 'arbustos' | 'arboles' | 'frutales'
export type Product = Omit<(typeof data)[number], 'category'> & { category: Category }
export const products = data as Product[]
export const categories = [...new Set(products.map(product => product.category))]
export function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}
export function inquiryFamily(product: Product): Family {
  return ['olivos', 'palmeras', 'yuccas'].includes(product.category) ? product.category as Family : 'otras'
}
