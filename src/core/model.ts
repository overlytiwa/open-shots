export type Device =
  | 'none'
  | 'browser'
  | 'safari'
  | 'arc'
  | 'macos'
  | 'windows'
  | 'iphone'
  | 'android'
  | 'tablet'
  | 'laptop'
  | 'desktop'
  | 'watch'
  | 'polaroid'
export type FrameStyle =
  | 'default'
  | 'glass-light'
  | 'glass-dark'
  | 'liquid'
  | 'inset-light'
  | 'inset-dark'
  | 'outline'
  | 'border'
  | 'retro'
  | 'card'
  | 'stack'
  | 'stack-2'
export type Motion =
  | 'none'
  | 'zoom-in'
  | 'zoom-out'
  | 'pan-left'
  | 'pan-right'
  | 'pan-up'
  | 'pan-down'
  | 'float'
  | 'orbit'
  | 'reveal'
  | 'fade'
  | 'spin'
  | 'swing'
  | 'parallax'
  | 'bounce'
  | 'flip-x'
  | 'flip-y'
  | 'rise'
  | 'drop'
  | 'pulse'
  | 'rock'
  | 'slide-left'
  | 'slide-right'
  | 'depth'
  | 'focus'
export interface Keyframe {
  id: string
  time: number
  x: number
  y: number
  scale: number
  rotate: number
  rotateX: number
  rotateY: number
  opacity: number
}
export interface AnimationBeat {
  id: string
  time: number
  duration: number
  pose: Pick<Keyframe, 'x' | 'y' | 'scale' | 'rotate' | 'rotateX' | 'rotateY'>
}
export interface Layer {
  id: string
  name: string
  kind: 'media' | 'text' | 'shape' | 'code'
  src: string
  mediaType: 'image' | 'video'
  x: number
  y: number
  width: number
  height: number
  scale: number
  rotate: number
  rotateX: number
  rotateY: number
  opacity: number
  radius: number
  shadow: number
  shadowType: 'none' | 'spread' | 'hug' | 'adaptive'
  shadowAngle: number
  shadowColor: string
  device: Device
  model: string
  displayOnly: boolean
  finish: string
  shadowDistance: number
  beats: AnimationBeat[]
  landscape: boolean
  style: FrameStyle
  frameColor: string
  fit: 'cover' | 'contain'
  cropX: number
  cropY: number
  zoom: number
  flipX: boolean
  flipY: boolean
  hidden: boolean
  locked: boolean
  reflection: number
  padding: number
  text: string
  color: string
  fontSize: number
  fontFamily: string
  align: 'left' | 'center' | 'right'
  bold: boolean
  shape: 'circle' | 'rectangle' | 'ring' | 'sphere' | 'cube' | 'arch'
  filter: 'none' | 'mono' | 'warm' | 'cool' | 'vintage' | 'vhs' | 'glitch'
  brightness: number
  contrast: number
  saturation: number
  blur: number
  motion: Motion
  keyframes: Keyframe[]
  keyframeInterpolation: 'eased' | 'smooth'
  trimStart: number
  trimEnd: number
  speed: number
  muted: boolean
  url: string
}
export interface Project {
  version: 1
  name: string
  width: number
  height: number
  layers: Layer[]
  background: {
    type: 'gradient' | 'solid' | 'image' | 'transparent' | 'magic' | 'mesh'
    colors: string[]
    angle: number
    src: string
    blur: number
    noise: number
    pattern: 'none' | 'grid' | 'dots' | 'lines'
    overlay: 'none'
    overlayOpacity: number
    magicVariant: number
    sceneSrc: string
    scenePosition: 'underlay' | 'overlay'
  }
  effects: {
    vfx: 'none' | 'noise'
    intensity: number
  }
  watermark: {
    text: string
    src: string
    opacity: number
    size: number
    position: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'center'
  }
  animation: {
    duration: number
    fps: number
    easing: 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'spring'
    loop: boolean
    zoom: number
    focusX: number
    focusY: number
  }
}
export const uid = () => crypto.randomUUID()
export const layer = (values: Partial<Layer> = {}): Layer => ({
  id: uid(),
  name: 'Screenshot',
  kind: 'media',
  src: '',
  mediaType: 'image',
  x: 50,
  y: 50,
  width: 75,
  height: 75,
  scale: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  opacity: 1,
  radius: 20,
  shadow: 40,
  shadowType: 'spread',
  shadowAngle: 90,
  shadowColor: '#000000',
  device: 'none',
  model: '',
  displayOnly: false,
  finish: '',
  shadowDistance: 24,
  beats: [],
  landscape: false,
  style: 'default',
  frameColor: '#202229',
  fit: 'cover',
  cropX: 50,
  cropY: 50,
  zoom: 1,
  flipX: false,
  flipY: false,
  hidden: false,
  locked: false,
  reflection: 0,
  padding: 12,
  text: 'Add your text',
  color: '#ffffff',
  fontSize: 52,
  fontFamily: 'Inter, Arial, sans-serif',
  align: 'center',
  bold: true,
  shape: 'sphere',
  filter: 'none',
  brightness: 100,
  contrast: 100,
  saturation: 100,
  blur: 0,
  motion: 'none',
  keyframes: [],
  keyframeInterpolation: 'eased',
  trimStart: 0,
  trimEnd: 6,
  speed: 1,
  muted: true,
  url: 'yourwebsite.com',
  ...values,
})
export const newProject = (): Project => ({
  version: 1,
  name: 'Untitled',
  width: 1920,
  height: 1440,
  layers: [layer()],
  background: {
    type: 'gradient',
    colors: ['#e0f1c6', '#39c8ab', '#006657'],
    angle: 45,
    src: '',
    blur: 0,
    noise: 0,
    pattern: 'none',
    overlay: 'none',
    overlayOpacity: 40,
    magicVariant: 0,
    sceneSrc: '',
    scenePosition: 'overlay',
  },
  effects: { vfx: 'none', intensity: 50 },
  watermark: { text: '', src: '', opacity: 0.8, size: 24, position: 'bottom-right' },
  animation: {
    duration: 10,
    fps: 30,
    easing: 'ease-in-out',
    loop: true,
    zoom: 1.35,
    focusX: 50,
    focusY: 50,
  },
})
export const devices: { id: Device; name: string; ratio: number }[] = [
  { id: 'none', name: 'Screenshot', ratio: 1.6 },
  { id: 'browser', name: 'Chrome', ratio: 1.6 },
  { id: 'safari', name: 'Safari', ratio: 1.6 },
  { id: 'arc', name: 'Arc', ratio: 1.5 },
  { id: 'macos', name: 'macOS window', ratio: 1.6 },
  { id: 'windows', name: 'Windows', ratio: 1.6 },
  { id: 'iphone', name: 'iPhone', ratio: 0.47 },
  { id: 'android', name: 'Android', ratio: 0.46 },
  { id: 'tablet', name: 'iPad', ratio: 0.75 },
  { id: 'laptop', name: 'MacBook', ratio: 1.55 },
  { id: 'desktop', name: 'Desktop', ratio: 1.45 },
  { id: 'watch', name: 'Watch', ratio: 0.83 },
  { id: 'polaroid', name: 'Polaroid', ratio: 0.91 },
]
export const motions: { id: Motion; name: string; group: string }[] = [
  ['none', 'Still', 'Basic'],
  ['zoom-in', 'Zoom in', 'Zoom'],
  ['zoom-out', 'Zoom out', 'Zoom'],
  ['focus', 'Focus zoom', 'Zoom'],
  ['pan-left', 'Pan left', 'Pan'],
  ['pan-right', 'Pan right', 'Pan'],
  ['pan-up', 'Pan up', 'Pan'],
  ['pan-down', 'Pan down', 'Pan'],
  ['float', 'Float', 'Loop'],
  ['orbit', 'Orbit', 'Loop'],
  ['pulse', 'Breathe', 'Loop'],
  ['swing', 'Swing', 'Loop'],
  ['rock', 'Rock', 'Loop'],
  ['parallax', 'Parallax', '3D'],
  ['depth', 'Depth', '3D'],
  ['flip-x', 'Flip X', '3D'],
  ['flip-y', 'Flip Y', '3D'],
  ['spin', 'Spin', '3D'],
  ['reveal', 'Reveal', 'Entrance'],
  ['fade', 'Fade', 'Entrance'],
  ['bounce', 'Bounce', 'Entrance'],
  ['rise', 'Rise', 'Entrance'],
  ['drop', 'Drop', 'Entrance'],
  ['slide-left', 'Slide left', 'Entrance'],
  ['slide-right', 'Slide right', 'Entrance'],
].map(([id, name, group]) => ({ id: id as Motion, name, group }))
export const backgrounds = [
  { name: 'Mint', colors: ['#e0f1c6', '#39c8ab', '#006657'] },
  { name: 'Teal', colors: ['#b8f5df', '#09baa6', '#004a42'] },
  { name: 'Lime', colors: ['#f0f5df', '#d2f68d', '#64b47a'] },
  { name: 'Forest', colors: ['#c6e7ba', '#25845d', '#063d30'] },
  { name: 'Pearl', colors: ['#ffffff', '#e2eeec', '#aec9c1'] },
  { name: 'Sage', colors: ['#edf2dc', '#bbd0b8', '#6a8b7a'] },
  { name: 'Jade', colors: ['#dcffe6', '#6fd6ac', '#167b60'] },
  { name: 'Fern', colors: ['#e2efc9', '#9fc27d', '#3c785c'] },
  { name: 'Seafoam', colors: ['#f3fff6', '#c2eee2', '#72b9a8'] },
  { name: 'Cypress', colors: ['#accabb', '#4a7c6b', '#214c42'] },
  { name: 'Emerald', colors: ['#cdf5c7', '#37b67b', '#006246'] },
  { name: 'Chartreuse', colors: ['#f4f7cd', '#d4ee80', '#93bd5c'] },
  { name: 'Silver', colors: ['#f7fbfa', '#d3dddb', '#a2b4b1'] },
  { name: 'Spruce', colors: ['#c4eee3', '#4a9d8d', '#1d5f55'] },
  { name: 'Ivory', colors: ['#fffff4', '#eef0d4', '#ced8b8'] },
  { name: 'Moss', colors: ['#e6ecd3', '#b1c299', '#6c8a61'] },
  { name: 'Pistachio', colors: ['#fbffef', '#d3e4ba', '#9dbe8e'] },
  { name: 'Aqua', colors: ['#c4ffef', '#05c6b4', '#007a72'] },
  { name: 'Olive', colors: ['#f5f0d5', '#c4cf99', '#879765'] },
  { name: 'Green glass', colors: ['#e8f7ee', '#a5d7c0', '#438e76'] },
  { name: 'Deep green', colors: ['#6eae8e', '#1f7158', '#073d31'] },
  { name: 'White', colors: ['#ffffff', '#f1f7f4', '#d8e8df'] },
  { name: 'Pale mint', colors: ['#f4fff7', '#ddf4e5', '#b6ddcc'] },
  { name: 'Dark teal', colors: ['#86c4b3', '#317f70', '#0f4c42'] },
]
export const sizes = [
  { name: 'Landscape', width: 1600, height: 1200 },
  { name: 'Square', width: 1200, height: 1200 },
  { name: 'Portrait', width: 1080, height: 1350 },
  { name: 'Story / Reel', width: 1080, height: 1920 },
  { name: 'Widescreen', width: 1920, height: 1080 },
  { name: 'Open Graph', width: 1200, height: 630 },
  { name: 'LinkedIn', width: 1200, height: 627 },
  { name: 'X post', width: 1600, height: 900 },
  { name: 'YouTube', width: 1280, height: 720 },
  { name: 'App Store', width: 1290, height: 2796 },
]
export const templates = [
  { name: 'Product promotion', subtitle: 'Screenshot', group: 'Image', kind: 'closeup' },
  { name: 'Product promotion', subtitle: 'Screenshot', group: 'Animated', kind: 'pan' },
  { name: 'UI showcase', subtitle: 'Screenshot', group: 'Image', kind: 'showcase' },
  { name: 'UI showcase', subtitle: 'Phone display', group: 'Image', kind: 'phone' },
  { name: 'Realistic desktop', subtitle: 'Browser', group: 'Image', kind: 'browser' },
] as const

/** Five layouts measured in the reference editor. The uploaded media remains editable. */
export function applyTemplate(p: Project, index: number, mediaRatio?: number): Project {
  const source = p.layers.find((l) => l.kind === 'media' && l.src) || p.layers[0] || layer()
  const kind = templates[index]?.kind || 'showcase'
  const base = newProject()
  const ratio = mediaRatio || (source.width * p.width) / Math.max(1, source.height * p.height)
  const targetHeight =
    kind === 'closeup' || kind === 'pan'
      ? 1080
      : kind === 'showcase' || kind === 'browser'
        ? 1536
        : 1440
  const dimensions = (height: number, max = 90) => ({
    height,
    width: Math.min(max, (height * targetHeight * ratio) / 1920),
  })
  const settings: Partial<Layer> =
    kind === 'closeup'
      ? {
          x: 68.6667,
          y: 68.4042,
          scale: 2.583,
          rotateX: 45,
          rotate: -45,
          radius: 20,
          shadow: 40,
        }
      : kind === 'pan'
        ? {
            x: 77.7812,
            y: 96.7625,
            scale: 2.21,
            radius: 0,
            shadow: 23,
            keyframeInterpolation: 'smooth',
            keyframes: [
              [0, 77.7812],
              [0.5, 77.7812],
              [2.5, 71.6004],
              [5, 53.68384],
              [9.6, 24.7546],
              [10, 24.7546],
            ].map(([time, x]) => ({
              id: uid(),
              time,
              x,
              y: 96.7625,
              scale: 2.21,
              rotate: 0,
              rotateX: 0,
              rotateY: 0,
              opacity: 1,
            })),
          }
        : kind === 'showcase'
          ? {
              ...dimensions(75),
              radius: 0,
              shadow: 15,
              x: 50,
              y: 50,
            }
          : kind === 'phone'
            ? {
                device: 'iphone',
                model: 'iphone-17-pro-max',
                displayOnly: true,
                x: 49.1056,
                y: 12.3739,
                scale: 1.84,
                rotateX: 19.2,
                rotateY: 38.4,
                rotate: -1,
                radius: 40,
                shadow: 10,
                shadowAngle: 135,
                shadowDistance: 56.57,
                width: 27,
                height: 77,
              }
            : {
                device: 'safari',
                x: 50,
                y: 50,
                radius: 12,
                shadow: 40,
                ...dimensions(70),
              }
  const mediaLayer = layer({
    src: source.src,
    name: source.name,
    mediaType: source.mediaType,
    trimStart: source.trimStart,
    trimEnd: source.trimEnd,
    muted: source.muted,
    device: 'none',
    model: '',
    displayOnly: false,
    id: uid(),
    beats: [],
    motion: 'none',
    keyframes: [],
    ...dimensions(70),
    ...settings,
  })
  const colors =
    kind === 'pan'
      ? ['#ffffff', '#d8eee3']
      : kind === 'showcase'
        ? ['#dddddd']
        : kind === 'phone'
          ? ['#eeeeee', '#a9b7b0']
          : kind === 'browser'
            ? ['#b9e4d2', '#427f69']
            : ['#eaf8eb', '#5cc5a5']
  return {
    ...base,
    name: p.name,
    width: 1920,
    height: targetHeight,
    layers: [mediaLayer],
    background: {
      ...base.background,
      type: colors.length === 1 ? 'solid' : 'gradient',
      colors,
      angle: kind === 'phone' ? 75 : 144,
    },
  }
}

export const deviceModels: Partial<Record<Device, { name: string; ratio: number }[]>> = {
  iphone: [
    { name: 'iPhone 17 Pro Max', ratio: 440 / 956 },
    { name: 'iPhone 12 Pro', ratio: 1170 / 2532 },
  ],
  android: [{ name: 'Galaxy S21 Ultra', ratio: 1440 / 3200 }],
  tablet: [{ name: 'iPad mini 6', ratio: 1488 / 2266 }],
  laptop: [{ name: 'MacBook Pro 16-inch', ratio: 1.55 }],
  desktop: [{ name: 'Desktop monitor', ratio: 1.55 }],
  watch: [{ name: 'Apple Watch Series 7', ratio: 0.73 }],
}
