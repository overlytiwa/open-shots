import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Play } from 'lucide-react'
import { applyTemplate, templates, type Project } from '../core/model'
import { media, render } from '../core/renderer'

function Preview({ project, active = false }: { project: Project; active?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let frame = 0
    const start = performance.now()
    const paint = () => {
      const ctx = ref.current?.getContext('2d')
      if (ctx) {
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
        ctx.setTransform(
          ctx.canvas.width / project.width,
          0,
          0,
          ctx.canvas.height / project.height,
          0,
          0,
        )
        render(ctx, project, active ? ((performance.now() - start) / 1000) % 10 : 0, media, true)
      }
      if (active) frame = requestAnimationFrame(paint)
    }
    paint()
    return () => cancelAnimationFrame(frame)
  }, [project, active])
  return (
    <canvas
      ref={ref}
      width={320}
      height={Math.round((320 * project.height) / project.width)}
      aria-hidden="true"
    />
  )
}

export function TemplateGallery({
  p,
  onApply,
}: {
  p: Project
  onApply: (index: number, ratio?: number) => void
}) {
  const [tab, setTab] = useState('All')
  const [detail, setDetail] = useState<number | null>(null)
  const [hover, setHover] = useState<number | null>(null)
  const [expanded, setExpanded] = useState('')
  const hasMedia = p.layers.some((l) => l.kind === 'media' && l.src)
  const source = p.layers.find((l) => l.kind === 'media' && l.src)
  const attached = source && media.cache.get(source.src)
  const ratio = attached
    ? attached instanceof HTMLVideoElement
      ? attached.videoWidth / attached.videoHeight
      : attached.naturalWidth / attached.naturalHeight
    : undefined
  const items = templates
    .map((t, i) => ({ ...t, index: i }))
    .filter((t) => tab === 'All' || t.group === tab)
  if (detail !== null) {
    const t = templates[detail]
    return (
      <div className="template-gallery detail">
        <button className="inline-link" onClick={() => setDetail(null)}>
          <ArrowLeft size={17} /> Back
        </button>
        <div className="template-detail-preview">
          <Preview project={applyTemplate(p, detail, ratio)} active={t.group === 'Animated'} />
        </div>
        <div className="template-detail-title">
          <span>
            <strong>{t.name}</strong>
            <small>{t.subtitle}</small>
          </span>
          {t.group === 'Animated' && <Play size={17} />}
        </div>
        <button
          className="wide-button template-use"
          disabled={!hasMedia}
          onClick={() => onApply(detail, ratio)}
        >
          Use template <ArrowRight size={16} />
        </button>
        {!hasMedia && <p className="panel-note">Add an image or video to use a template</p>}
      </div>
    )
  }
  return (
    <div className="template-gallery">
      <p className="panel-note">A starting point for your screenshot. Everything stays editable.</p>
      <div className="template-filter">
        {['All', 'Image', 'Animated'].map((v) => (
          <button
            key={v}
            aria-pressed={tab === v}
            onClick={() => {
              setTab(v)
              setExpanded('')
            }}
          >
            {v}
          </button>
        ))}
      </div>
      {!hasMedia && (
        <p className="panel-note">Add media to preview templates with your screenshot</p>
      )}
      {[...new Set(items.map((t) => t.name))].map((name) => {
        const group = items.filter((t) => t.name === name)
        return (
          <section key={name} className="template-group">
            <div className="template-group-head">
              <h3>{name}</h3>
              {group.length > 1 && (
                <button onClick={() => setExpanded(expanded === name ? '' : name)}>
                  {expanded === name ? 'Show less' : 'See all'}
                </button>
              )}
            </div>
            <div className="template-cards">
              {(expanded === name ? group : group.slice(0, 3)).map((t) => (
                <button
                  key={t.index}
                  className="template-tile"
                  onMouseEnter={() => setHover(t.index)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(t.index)}
                  onClick={() => setDetail(t.index)}
                >
                  <span className="template-tile-art">
                    <Preview
                      project={applyTemplate(p, t.index, ratio)}
                      active={hover === t.index && t.group === 'Animated'}
                    />
                  </span>
                  <strong>{t.subtitle}</strong>
                  {t.group === 'Animated' && <small>Animated</small>}
                </button>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
