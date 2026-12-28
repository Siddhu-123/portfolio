import { useLayoutEffect, useRef } from 'react'

export default function Head({ title, note, children }) {
  return (
    <div className="head g4">
      <h2 className="wide">{title}</h2>
      <div>
        {note && <p>{note}</p>}
        {children}
      </div>
    </div>
  )
}

// The opening line, sized to run exactly from the first column to the last.
export function FitTitle({ name, lines }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    const inner = el.lastElementChild
    const fit = () => {
      const size = parseFloat(getComputedStyle(el).fontSize)
      const w = inner.getBoundingClientRect().width
      // 0.07em: the space around the first and last letters
      if (w) el.style.fontSize = `${Math.floor(((size * el.clientWidth) / (w - size * 0.07)) * 10) / 10}px`
    }
    fit()
    document.fonts?.ready.then(fit)
    if (typeof ResizeObserver === 'undefined') return undefined
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [lines])
  return (
    <h1 className="fit" ref={ref}>
      <span className="sr-only">{name}: </span>
      <span>{lines.map((l, i) => <span key={l}>{i > 0 && ' '}{l}</span>)}</span>
    </h1>
  )
}
