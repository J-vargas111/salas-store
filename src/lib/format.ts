const cop = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

export const formatCOP = (value: number) => cop.format(value)

export const discount = (price: number, compareAtPrice?: number) =>
  compareAtPrice ? Math.round((1 - price / compareAtPrice) * 100) : 0
