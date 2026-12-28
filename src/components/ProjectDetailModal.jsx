import { useEffect, useRef } from 'react'
import { projects } from '../data/projects'
import Arrow from '../shared/Arrow'
import StatusPill from './StatusPill'

const asset = (p) => `${import.meta.env.BASE_URL}${p}`
const FOCUSABLE = 'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const Row = ({ label, children }) => (
  <div className="row g4">
    <dt className="soft">{label}</dt>
    <dd>{children}</dd>
  </div>
)

export default function ProjectDetailModal({ project, onSelect, onClose, onPrev, onNext }) {
  const handlers = useRef({ onClose, onPrev, onNext })
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const bodyRef = useRef(null)
  const pressStartedOnBackdrop = useRef(false)

  useEffect(() => {
    handlers.current = { onClose, onPrev, onNext }
  })

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') handlers.current.onClose()
      if (e.key === 'ArrowLeft') handlers.current.onPrev()
      if (e.key === 'ArrowRight') handlers.current.onNext()
      if (e.key === 'Tab') {
        // Keep focus inside the dialog.
        const nodes = [...(dialogRef.current?.querySelectorAll(FOCUSABLE) ?? [])]
        if (nodes.length === 0) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        const inside = dialogRef.current.contains(document.activeElement)
        if (e.shiftKey && (document.activeElement === first || !inside)) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [])

  // Start each project at the top when switching with prev/next or "Related".
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 })
  }, [project.id])

  const related = projects
    .filter((p) => p.id !== project.id && p.categories.some((c) => project.categories.includes(c)))
    .slice(0, 3)

  const href = project.liveUrl || project.repo
  const hasVideo = Boolean(project.media?.video)
  const visual = hasVideo ? (
    <video
      key={project.id}
      src={asset(project.media.video)}
      poster={asset(project.media.poster)}
      aria-label={`Walkthrough of ${project.title}`}
      autoPlay={!reducedMotion()}
      controls={reducedMotion()}
      muted
      loop
      playsInline
    />
  ) : project.media?.poster ? (
    <img
      key={project.id}
      src={asset(project.media.poster)}
      alt={`Preview of ${project.title}`}
      loading="lazy"
    />
  ) : null
  const preview = visual && (
    <figure className="sheet-media g4">
      <figcaption>
        <span className="soft">{hasVideo ? '10 s walkthrough' : 'Screenshot'}</span>
        {href && (
          <a href={href} target="_blank" rel="noreferrer" className="go">
            {project.liveUrl ? 'Open live app' : 'View on GitHub'} <Arrow dir="out" />
          </a>
        )}
      </figcaption>
      {href && !(hasVideo && reducedMotion()) ? (
        <a href={href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`} className="shot">
          {visual}
        </a>
      ) : (
        <div className="shot">{visual}</div>
      )}
    </figure>
  )

  return (
    <div
      className="sheet-back"
      onPointerDown={(e) => {
        pressStartedOnBackdrop.current = e.target === e.currentTarget
      }}
      onClick={(e) => {
        // Close only on a click that both starts and ends on the backdrop,
        // so dragging a text selection out of the dialog does not close it.
        if (e.target === e.currentTarget && pressStartedOnBackdrop.current) onClose()
      }}
    >
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="project-title" className="sheet">
        <div className="sheet-bar">
          <StatusPill project={project} />
          <div>
            <button type="button" onClick={onPrev} aria-label="Previous project" className="icon-btn">
              <Arrow dir="left" />
            </button>
            <button type="button" onClick={onNext} aria-label="Next project" className="icon-btn">
              <Arrow dir="right" />
            </button>
            <button ref={closeRef} type="button" onClick={onClose} className="btn">
              Close
            </button>
          </div>
        </div>

        <div ref={bodyRef} className="sheet-body">
          <h2 id="project-title" className="wide">{project.title}</h2>
          {preview}

          <dl className="rows">
            <Row label="What I built">
              <ul>
                {project.summary.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Row>
            <Row label="Results">
              <p className="big">{project.metrics}</p>
            </Row>
            <Row label="Key technologies">{project.tech.join(', ')}</Row>
            {project.learned?.length > 0 && (
              <Row label="What I learned">
                <ul>
                  {project.learned.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Row>
            )}
            <Row label="In one line">{project.resumeBullet}</Row>
            <Row label="Area">{project.categories.join(', ')}</Row>
            {project.links.length > 0 && (
              <Row label="Links">
                <div className="sheet-links">
                  {project.links.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="btn">
                      {l.label} <Arrow dir="out" />
                    </a>
                  ))}
                </div>
              </Row>
            )}
            {related.length > 0 && (
              <Row label="Related">
                {related.map((r) => (
                  <button key={r.id} type="button" onClick={() => onSelect(r.id)} className="related">
                    {r.title} <Arrow dir="right" />
                  </button>
                ))}
              </Row>
            )}
          </dl>
        </div>
      </div>
    </div>
  )
}
