import meta from './logoMeta.json'

const LOGO_META = meta as Record<string, { light: boolean; w: number; h: number }>

// Every logo file is trimmed tight to the mark, so wide wordmarks and square badges differ a lot in shape.
// To make them look equally big, each logo is shown at the same visual weight (equal area, not equal width):
// width = k * sqrt(aspect) of its box. Wide logos reach the full width, square ones are taller instead of tiny.
// k is tuned per container (cards are roomy, the folder grid cells are short).
export function logoWidthPct(src: string | undefined, k: number): number | undefined {
  if (!src) return undefined
  const file = decodeURIComponent(src.split('/').pop() ?? '')
  const m = LOGO_META[file]
  if (!m || !m.h) return undefined
  return Math.min(100, Math.round(k * Math.sqrt(m.w / m.h) * 1000) / 10)
}
