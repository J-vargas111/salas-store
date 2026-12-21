// Guías de tallas. ⚠️ MEDIDAS DE EJEMPLO: confirmar con el cliente.

export interface SizeGuide {
  title: string
  note: string
  headers: string[]
  rows: string[][]
}

export const sizeGuides = {
  tops: {
    title: 'Camisetas, buzos y chaquetas',
    note: 'Mide el contorno del pecho por la parte más ancha. Si estás entre dos tallas, elige la mayor.',
    headers: ['Talla', 'Pecho (cm)', 'Largo (cm)'],
    rows: [
      ['S', '96 – 101', '70'],
      ['M', '102 – 107', '72'],
      ['L', '108 – 113', '74'],
      ['XL', '114 – 119', '76'],
    ],
  },
  bottoms: {
    title: 'Jeans y pantalones',
    note: 'La talla corresponde a la cintura. Mide a la altura del ombligo, sin apretar.',
    headers: ['Talla', 'Cintura (cm)', 'Cadera (cm)'],
    rows: [
      ['28', '71 – 73', '88'],
      ['30', '76 – 78', '93'],
      ['32', '81 – 83', '98'],
      ['34', '86 – 88', '103'],
      ['36', '91 – 93', '108'],
    ],
  },
  shoes: {
    title: 'Calzado',
    note: 'Mide tu pie del talón a la punta del dedo más largo, de pie y al final del día.',
    headers: ['CO', 'US', 'EU', 'Pie (cm)'],
    rows: [
      ['38', '6.5', '39', '24.5'],
      ['39', '7.5', '40', '25.3'],
      ['40', '8', '41', '26'],
      ['41', '9', '42', '26.7'],
      ['42', '10', '43', '27.5'],
      ['43', '11', '44', '28.3'],
    ],
  },
} satisfies Record<string, SizeGuide>

const LETTERS = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

/**
 * Elige la guía según las tallas del producto: letras -> prendas de arriba;
 * números hasta 36 -> cintura; números mayores -> calzado. Talla única -> sin guía.
 */
export function sizeGuideFor(sizes: string[]): SizeGuide | null {
  if (!sizes.length || sizes.every((s) => s === 'Única')) return null
  if (sizes.every((s) => LETTERS.includes(s))) return sizeGuides.tops
  const numbers = sizes.map(Number)
  if (numbers.some(Number.isNaN)) return null
  return Math.max(...numbers) <= 36 ? sizeGuides.bottoms : sizeGuides.shoes
}
