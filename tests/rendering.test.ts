import { createCanvas } from '@napi-rs/canvas'
import { describe, expect, it } from 'vitest'
import { layer } from '../src/core/model'
import { paintShadow } from '../src/core/shadows'
import { applyTemplate, newProject } from '../src/core/model'
import { animatedLayer } from '../src/core/animation'

describe('shadow renderer', () => {
  it('creates a soft monochrome shadow even without Canvas filter support', () => {
    const canvas = createCanvas(240, 160)
    const source = createCanvas(240, 160)
    const mask = source.getContext('2d')
    mask.fillStyle = '#ff6633'
    mask.fillRect(75, 35, 90, 90)
    const context = canvas.getContext('2d')
    Object.defineProperty(context, 'filter', {
      set() {},
      get() {
        return 'none'
      },
    })
    const item = layer({
      width: 37.5,
      height: 56.25,
      shadowType: 'spread',
      shadowColor: '#000000',
      shadow: 40,
    })
    paintShadow(
      context as unknown as CanvasRenderingContext2D,
      source as unknown as HTMLCanvasElement,
      item,
      240,
      160,
      1,
    )
    const pixels = context.getImageData(0, 0, 240, 160).data
    let soft = 0,
      colored = 0
    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i + 3] > 0 && pixels[i + 3] < 255) soft++
      if (pixels[i] !== pixels[i + 1] || pixels[i + 1] !== pixels[i + 2]) colored++
    }
    expect(soft).toBeGreaterThan(200)
    expect(colored).toBe(0)
    expect(pixels[3]).toBe(0)
  })
})

describe('measured animated template', () => {
  it('crosses the reference camera positions smoothly and holds the end pose', () => {
    const project = applyTemplate(newProject(), 1)
    const shot = project.layers[0]
    for (const [time, x] of [
      [0, 77.7812],
      [0.5, 77.7812],
      [2.5, 71.6004],
      [5, 53.68384],
      [9.6, 24.7546],
      [10, 24.7546],
    ]) {
      expect(animatedLayer(shot, project, time).x).toBeCloseTo(x, 4)
    }
    const before = animatedLayer(shot, project, 5 - 0.001).x
    const after = animatedLayer(shot, project, 5 + 0.001).x
    expect(Math.abs(before - after)).toBeLessThan(0.03)
    expect(animatedLayer(shot, project, 7).x).toBeLessThan(53.68384)
  })
  it('uses the uploaded media ratio when switching from a device to a screenshot template', () => {
    const p = newProject()
    p.layers[0] = {
      ...p.layers[0],
      src: 'data:image/png;base64,AA==',
      device: 'iphone',
      width: 50,
      height: 20,
    }
    const result = applyTemplate(p, 2, 0.5)
    expect(result.layers[0].device).toBe('none')
    expect(result.layers[0].width).toBe(30)
    expect(result.layers[0].height).toBe(75)
  })
})
