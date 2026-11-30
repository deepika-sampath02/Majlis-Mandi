import { useState } from 'react'
import { img } from '../data'

// Renders your image from /public/images. If the file is missing it shows a labelled
// placeholder so you can still see (and test) the layer.
export default function ImgLayer({ file, className = '', label, variant = 'food', index = 0 }) {
  const [ok, setOk] = useState(true)
  if (ok) {
    return <img className={className} src={img(file)} alt="" draggable={false} onError={() => setOk(false)} />
  }
  if (variant === 'platter') {
    return (
      <div className={`ph ph-platter ${className}`}>
        <span>{label || file}</span>
      </div>
    )
  }
  if (variant === 'bg') return null
  return (
    <div className={`ph ph-food ph-food-${index % 4} ${className}`}>
      <span>{label || file}</span>
    </div>
  )
}
