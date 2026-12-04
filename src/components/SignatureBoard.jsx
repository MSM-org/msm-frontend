import { useId, useRef, useState } from 'react'

const width = 1280
const height = 480
const ink = '#172c42'
const weight = 5

async function exportDrawing(paths) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  context.fillStyle = 'white'
  context.fillRect(0, 0, width, height)
  context.strokeStyle = ink
  context.lineWidth = weight
  context.lineCap = context.lineJoin = 'round'
  for (const path of paths) context.stroke(new Path2D(path))
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
  if (!blob || blob.size > 5 * 1024 * 1024) throw new Error('Unable to export the signature.')
  return new File([blob], 'signature.png', { type: 'image/png' })
}

export default function SignatureBoard({ label, disabled, onChange, onPending }) {
  const hint = useId()
  const active = useRef(null)
  const paths = useRef([])
  const revision = useRef(0)
  const [lines, setLines] = useState([])
  const [exportError, setExportError] = useState(false)

  function position(event) {
    const svg = event.currentTarget
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse())
    return [point.x.toFixed(2), point.y.toFixed(2)].join(' ')
  }

  function begin(event) {
    if (disabled || active.current !== null || event.button !== 0) return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    active.current = event.pointerId
    revision.current++
    const point = position(event)
    paths.current.push('M' + point + ' l0.01 0')
    setLines([...paths.current])
    setExportError(false)
    onChange(null)
    onPending(true)
  }

  function move(event) {
    if (active.current !== event.pointerId) return
    paths.current[paths.current.length - 1] += ' L' + position(event)
    setLines([...paths.current])
  }

  async function publish() {
    const version = ++revision.current
    onPending(true)
    try {
      const file = await exportDrawing(paths.current)
      if (version === revision.current) {
        setExportError(false)
        onChange(file)
      }
    } catch {
      if (version === revision.current) setExportError(true)
    } finally {
      if (version === revision.current) onPending(false)
    }
  }

  function end(event) {
    if (active.current !== event.pointerId) return
    if (event.type === 'pointerup') move(event)
    active.current = null
    void publish()
  }

  function clear() {
    revision.current++
    active.current = null
    paths.current = []
    setLines([])
    setExportError(false)
    onChange(null)
    onPending(false)
  }

  return <div className="staff-field mb-4">
    <span className="font-semibold">{label}</span>
    <div className="overflow-hidden rounded border border-[#8c98a4] bg-white">
      <svg viewBox={'0 0 ' + width + ' ' + height} role="img" aria-label={label} aria-describedby={hint}
        style={{ display: 'block', width: '100%', height: 'auto', touchAction: 'none', userSelect: 'none', cursor: 'crosshair' }}
        onPointerDown={begin} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
        <g fill="none" stroke={ink} strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round">
          {lines.map((line, index) => <path key={index} d={line} />)}
        </g>
      </svg>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="staff-hint" id={hint}>Sign above using mouse or touch.</span>
      <button type="button" className="staff-secondary" disabled={disabled || !lines.length} onClick={clear}>Clear</button>
    </div>
    {exportError && <p role="alert" className="staff-field-error">The signature could not be prepared. <button type="button" onClick={publish}>Try again</button></p>}
  </div>
}
