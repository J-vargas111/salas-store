'use client'

import { createLocalStore } from '@/lib/admin/storage'
import type { Product, Variant } from '@/types'

export const THRESHOLD_KEY = 'salas-store:admin:umbral:v1'
export const DEFAULT_THRESHOLD = 3

const store = createLocalStore<number>(THRESHOLD_KEY, (d) => (typeof d === 'number' && d >= 0 && d <= 999 ? d : null))

/** Umbral de "poco stock" por talla (editable en /admin/inventario). */
export const useThreshold = () => store.useValue() ?? DEFAULT_THRESHOLD
export const setThreshold = (n: number) => store.write(Math.max(0, Math.min(999, Math.round(n))))
export const clearThreshold = () => store.write(null)

export type StockLevel = 'agotado' | 'poco' | 'ok'

export const stockLevel = (stock: number, threshold: number): StockLevel => (stock <= 0 ? 'agotado' : stock <= threshold ? 'poco' : 'ok')

/** Tallas en alerta (agotadas o con poco stock) de un producto. */
export const alertVariants = (p: Product, threshold: number): Variant[] => p.variants.filter((v) => stockLevel(v.stock, threshold) !== 'ok')

export const totalStock = (p: Product) => p.variants.reduce((n, v) => n + v.stock, 0)
