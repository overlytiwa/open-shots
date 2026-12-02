type ImageSource = HTMLImageElement | HTMLVideoElement

const saved = new WeakMap<ImageSource, string[]>()
const hex = (rgb: number[]) =>
  '#' + rgb.map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')

/** The palette comes from the attached media, never from preset swatches. */
export function imagePalette(image: ImageSource): string[] {
  const cached = saved.get(image)
  if (cached && !(image instanceof HTMLVideoElement)) return cached
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 72
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  ctx.drawImage(image, 0, 0, 72, 72)
  const pixels = ctx.getImageData(0, 0, 72, 72).data
  const buckets = new Map<number, { count: number; r: number; g: number; b: number }>()
  for (let i = 0; i < pixels.length; i += 8) {
    if (pixels[i + 3] < 128) continue
    const r = pixels[i],
      g = pixels[i + 1],
      b = pixels[i + 2]
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4)
    const entry = buckets.get(key) || { count: 0, r: 0, g: 0, b: 0 }
    entry.count++
    entry.r += r
    entry.g += g
    entry.b += b
    buckets.set(key, entry)
  }
  const ranked = [...buckets.values()]
    .sort((a, b) => b.count - a.count)
    .map(({ count, r, g, b }) => [r / count, g / count, b / count])
  const selected: number[][] = []
  const distance = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
  for (const color of ranked) {
    if (selected.every((v) => distance(color, v) > 42)) selected.push(color)
    if (selected.length === 6) break
  }
  // Preserve small but visible bright accents, such as app icons in a dark screenshot.
  const vivid = ranked.find(
    (rgb) =>
      Math.max(...rgb) - Math.min(...rgb) > 70 && selected.every((v) => distance(rgb, v) > 35),
  )
  if (vivid) selected.splice(2, 0, vivid)
  const result = (selected.length ? selected : [[220, 230, 225]]).map(hex)
  saved.set(image, result)
  return result
}

export function magicStops(colors: string[], variant = 0) {
  const coordinates = [
    [
      [40, 20],
      [80, 0],
      [80, 100],
      [0, 0],
    ],
    [
      [72, 13],
      [13, 87],
      [58, 67],
      [54, 83],
    ],
    [
      [30, 23],
      [93, 23],
      [73, 26],
      [56, 51],
    ],
    [
      [41, 59],
      [24, 34],
      [66, 76],
      [48, 53],
    ],
    [
      [69, 53],
      [5, 98],
      [38, 49],
      [30, 96],
    ],
  ][variant % 5]
  return coordinates.map(([x, y], i) => ({ x, y, color: colors[i % colors.length] }))
}

export function magicCss(colors: string[], variant = 0) {
  if (!colors.length) return '#dce9df'
  return (
    magicStops(colors, variant)
      .map(
        ({ x, y, color }) => `radial-gradient(ellipse at ${x}% ${y}%, ${color}, transparent 75%)`,
      )
      .join(', ') + `, ${colors[0]}`
  )
}
