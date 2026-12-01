import inventoryData from './data/portal-inventory.json'
import type { Category } from './catalogue'

type PortalCategory = Category | 'trepadoras'
export type Format = { code: string; variety: string; container: string; measure: string; price: number; stock: number }
export type InventoryGroup = { id: string; name: string; category: PortalCategory; photo: string | null; formats: Format[] }

export const inventory: InventoryGroup[] = inventoryData.map(group => ({
  ...group,
  category: group.category as PortalCategory,
  formats: group.formats.map(([code, variety, container, measure]) => {
    const seed = Number(code.replace(/\D/g, ''))
    const litres = Number(container.replace(',', '.')) || 0
    return {
      code, variety, container, measure,
      price: 250 + (seed % 11) * 25 + Math.round(litres * 59),
      stock: seed % 13 === 0 ? 0 : (litres >= 90 ? 4 : 12) * (1 + seed % 12),
    }
  }),
}))

export const inventoryItems = new Map(inventory.flatMap(group => group.formats.map(format => [format.code, { group, format }])))
export const categoryKeys = [...new Set(inventory.map(group => group.category))]
export const containerSizes = [...new Set(inventory.flatMap(group => group.formats.map(format => format.container)))]
  .sort((a, b) => (parseFloat(a.replace(',', '.')) || Infinity) - (parseFloat(b.replace(',', '.')) || Infinity))

export const demoGarden = 'demo'
export type Garden = typeof demoGarden
export type Basket = Record<string, number>
export type Delivery = 'pickup' | 'delivery'
export type Order = { id: string; garden: Garden; date: string; lines: Basket; delivery: Delivery; destination: string; total: number }
export type PortalStore = { garden: Garden | null; carts: Partial<Record<Garden, Basket>>; orders: Order[] }
export const storageKey = 'mas-de-valero:portal:v2'
const initialStore: PortalStore = { garden: null, carts: {}, orders: [] }

export function readPortalStore(): PortalStore {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? 'null') as PortalStore | null
    if (stored && Array.isArray(stored.orders) && stored.carts && (stored.garden === null || stored.garden === demoGarden)) return stored

    const previous = JSON.parse(localStorage.getItem('mas-de-valero:portal:v1') ?? 'null') as {
      garden: string | null; carts: Record<string, Basket>; orders: Order[]
    } | null
    if (previous?.carts && Array.isArray(previous.orders)) {
      const currentBasket = previous.garden ? previous.carts[previous.garden] : undefined
      return {
        garden: null,
        carts: { demo: currentBasket ?? Object.values(previous.carts).find(basket => Object.keys(basket).length) ?? {} },
        orders: previous.orders.map(order => ({ ...order, garden: demoGarden })),
      }
    }
  } catch {
    // Invalid or unavailable local storage starts a new demo.
  }
  return initialStore
}

export function remainingStock(store: PortalStore, code: string) {
  const sold = store.orders.reduce((sum, order) => sum + (order.lines[code] ?? 0), 0)
  return Math.max(0, (inventoryItems.get(code)?.format.stock ?? 0) - sold)
}

export function basketTotal(basket: Basket) {
  return Object.entries(basket).reduce((sum, [code, quantity]) => sum + (inventoryItems.get(code)?.format.price ?? 0) * quantity, 0)
}

export const unitsIn = (basket: Basket) => Object.values(basket).reduce((sum, quantity) => sum + quantity, 0)
export const containerLabel = (container: string) => /^\d+(,\d+)?$/.test(container) ? container + ' L' : container
export const formatLabel = ({ variety, container, measure }: Format) =>
  [variety, containerLabel(container), measure].filter(Boolean).join(' · ')
