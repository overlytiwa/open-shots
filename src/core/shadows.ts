import type { Layer } from './model'

/** Draw the silhouette off-canvas and project only its native canvas shadow. */
export function paintShadow(
  ctx: CanvasRenderingContext2D,
  mask: HTMLCanvasElement,
  l: Layer,
  width: number,
  height: number,
  density: number,
  adaptiveColor = '#506c61',
) {
  if (!l.shadow || l.shadowType === 'none') return
  const unit = ((l.width * width + l.height * height) * l.scale) / 15000
  const angle = (l.shadowAngle * Math.PI) / 180
  const length = (l.shadowDistance / 24) * unit
  const profiles =
    l.shadowType === 'hug'
      ? [
          [0.55, 1.65, 0.33],
          [1.65, 4.95, 0.28],
        ]
      : [
          [1.1, 1.65, 0.16],
          [3.3, 4.95, 0.16],
          [6.6, 9.9, 0.14],
          [11, 16.5, 0.11],
        ]
  const alpha = Math.min(1, l.shadow / 40)
  // Native shadowBlur is measured in backing-store pixels, even when the context is scaled.
  for (const [offset, blur, opacity] of profiles) {
    ctx.save()
    ctx.globalAlpha *= opacity * alpha
    ctx.shadowColor = l.shadowType === 'adaptive' ? adaptiveColor : l.shadowColor
    ctx.shadowBlur = blur * unit * density
    ctx.shadowOffsetX = width * 4 * density + Math.cos(angle) * offset * length * density
    ctx.shadowOffsetY = Math.sin(angle) * offset * length * density
    // This source never reaches the destination; the soft shadow does.
    ctx.drawImage(mask, -width * 4, 0, width, height)
    ctx.restore()
  }
}
