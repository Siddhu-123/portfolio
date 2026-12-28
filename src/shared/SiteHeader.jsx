import { useEffect, useState } from 'react'
import Arrow from './Arrow'

export const Mark = () => (
  <span className="mark" aria-hidden="true"><i /><i /><i /><i /></span>
)

// Day/night, remembered under the `theme` key.
export function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      localStorage.removeItem('theme-dark') // legacy duplicate key
      const stored = localStorage.getItem('theme')
      if (stored === 'dark' || stored === 'light') return stored === 'dark'
    } catch { /* storage unavailable */ }
    return Boolean(window.matchMedia?.('(prefers-color-scheme: dark)').matches)
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', dark)
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* storage unavailable */ }
  }, [dark])
  return [dark, () => setDark((d) => !d)]
}

// Marks the section being read, and hides the bar while scrolling down (it returns on the way up).
function useScroll(links) {
  const [active, setActive] = useState('')
  useEffect(() => {
    let raf = 0
    let last = window.scrollY
    const run = () => {
      raf = 0
      const y = window.scrollY
      if (Math.abs(y - last) > 6) {
        document.documentElement.dataset.nav = y > last && y > 300 ? 'down' : 'up'
        last = y
      }
      let on = ''
      links.forEach(({ href }) => {
        const el = document.getElementById(href.slice(1))
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) on = href
      })
      setActive(on)
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', queue, { passive: true })
    return () => { window.removeEventListener('scroll', queue); cancelAnimationFrame(raf) }
  }, [links])
  return active
}

export default function SiteHeader({ photosUrl, links, skipTo }) {
  const [dark, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  const active = useScroll(links)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <a className="to-content" href={skipTo.href}>{skipTo.label}</a>
      <header className="bar">
        <div className="wrap g4 bar-in">
          <a className="who" href="#top" aria-label="Siddhartha, back to top"><Mark /><span>Siddhartha</span></a>
          <span className="switch"><a href={photosUrl}>Photography <Arrow dir="right" /></a></span>
          <nav className={`links${open ? ' open' : ''}`} aria-label="Sections" id="site-links">
            {links.map((l) => (
              <a key={l.href} href={l.href} aria-current={active === l.href ? 'true' : undefined} onClick={() => setOpen(false)}>{l.label}</a>
            ))}
            <button type="button" className="icon-btn" role="switch" aria-checked={dark} aria-label="Night mode" title={dark ? 'Switch to day' : 'Switch to night'} onClick={toggle}>
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                {dark ? <path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7Z" /> : <path d="M8 4.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7ZM7.2 0h1.6v2.6H7.2zM7.2 13.4h1.6V16H7.2zM0 7.2h2.6v1.6H0zM13.4 7.2H16v1.6h-2.6zM1.8 2.9l1.1-1.1 1.9 1.9-1.1 1.1zM11.2 12.3l1.1-1.1 1.9 1.9-1.1 1.1zM12.3 4.8l-1.1-1.1 1.9-1.9 1.1 1.1zM2.9 14.2l-1.1-1.1 1.9-1.9 1.1 1.1z" />}
              </svg>
            </button>
          </nav>
          <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-controls="site-links" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
            <svg viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d={open ? 'M2 2l12 12M14 2L2 14' : 'M1 5h14M1 11h14'} /></svg>
          </button>
        </div>
      </header>
    </>
  )
}
