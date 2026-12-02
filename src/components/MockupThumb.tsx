import frames from '../../public/models/frames/frames.json'
import type { DeviceAsset } from '../core/devices'
import type { Layer } from '../core/model'

export function MockupThumb({ asset, layer }: { asset: DeviceAsset; layer?: Layer }) {
  const frame = frames[asset.id as keyof typeof frames]
  const root = '/models/frames/'
  return (
    <span className="mockup-thumb" style={{ aspectRatio: `${frame.width}/${frame.height}` }}>
      {layer?.src && layer.mediaType === 'image' && (
        <img
          className="mockup-thumb-screen"
          src={layer.src}
          alt=""
          style={{ maskImage: `url('${root}${frame.mask}')` }}
        />
      )}
      <img className="mockup-thumb-frame" src={root + frame.file} alt="" />
    </span>
  )
}
