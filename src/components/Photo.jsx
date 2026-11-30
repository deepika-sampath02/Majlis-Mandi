import { useState } from 'react'
import { img } from '../data'

// An <img> that quietly disappears if the file is missing (a dashed placeholder box shows through).
export default function Photo({ file }) {
  const [ok, setOk] = useState(true)
  return ok ? <img src={img(file)} alt="" loading="lazy" decoding="async" onError={() => setOk(false)} /> : null
}
