import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { allCategories, projects } from '../data/projects'
import ProjectDetailModal from './ProjectDetailModal'
import StatusPill from './StatusPill'

const statusFilters = [
  { id: 'all', label: 'Any status' },
  { id: 'progress', label: 'In progress' },
  { id: 'completed', label: 'Completed' },
  { id: 'prototype', label: 'Prototype' },
]

const isTypingTarget = (el) =>
  el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)

function ProjectCard({ project, onOpen }) {
  return (
    <article className="px-card px-card-hover flex h-full flex-col p-5">
      <div className="flex flex-wrap items-center gap-2">
        <StatusPill project={project} />
        {project.categories.map((c) => (
          <span key={c} className="text-xs font-bold text-muted">
            #{c}
          </span>
        ))}
      </div>
      <h3 className="mt-3 font-display text-2xl leading-tight text-ink">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.summary[0]}</p>
      <p className="mt-3 font-mono text-xs text-muted">{project.metrics}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.slice(0, 5).map((t) => (
          <span key={t} className="rounded-full bg-surface-3 px-2 py-0.5 text-[11px] font-bold text-ink">
            {t}
          </span>
        ))}
        {project.tech.length > 5 && (
          <span className="px-1 text-[11px] font-bold text-muted">+{project.tech.length - 5}</span>
        )}
      </div>
      <div className="mt-auto pt-5">
        <button type="button" onClick={() => onOpen(project.id)} className="px-btn !py-1.5 text-sm">
          Details <ArrowUpRight size={15} />
        </button>
      </div>
    </article>
  )
}

export default function ProjectsSection() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('all')
  const [openId, setOpenId] = useState(null)
  const searchRef = useRef(null)
  const modalOpen = useRef(false)

  useEffect(() => {
    modalOpen.current = openId !== null
  }, [openId])

  useEffect(() => {
    const onKey = (e) => {
      // Ignore while the project dialog is open: the search box is behind it.
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || modalOpen.current || isTypingTarget(e.target)) return
      e.preventDefault()
      searchRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const counts = useMemo(() => {
    const c = { All: projects.length }
    projects.forEach((p) => p.categories.forEach((cat) => (c[cat] = (c[cat] || 0) + 1)))
    return c
  }, [])

  const statusCounts = useMemo(() => {
    const c = { all: projects.length }
    projects.forEach((p) => (c[p.status] = (c[p.status] || 0) + 1))
    return c
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter((p) => {
      if (category !== 'All' && !p.categories.includes(category)) return false
      if (status !== 'all' && p.status !== status) return false
      if (!q) return true
      return [p.title, p.statusLabel, ...p.tech, ...p.summary, ...p.categories].join(' ').toLowerCase().includes(q)
    })
  }, [query, category, status])

  // Prev/next walk the visible list; a project opened from "Related" that the
  // current filter hides falls back to walking the full list.
  const navList = filtered.some((p) => p.id === openId) ? filtered : projects
  const openIndex = navList.findIndex((p) => p.id === openId)
  const openProject = openIndex >= 0 ? navList[openIndex] : null

  const step = (dir) => {
    if (openIndex < 0) return
    setOpenId(navList[(openIndex + dir + navList.length) % navList.length].id)
  }

  return (
    <section id="projects" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="slide-in flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="wordmark text-5xl sm:text-6xl" data-text="Projects">
              Projects
            </h2>
            <p className="mt-3 text-ink-soft">
              {projects.length} projects · status labels show what is finished, live, in progress or prototyped.
            </p>
          </div>
          <label className="px-input flex w-full items-center gap-2 px-4 py-2 sm:w-72">
            <Search size={16} className="shrink-0 text-muted" />
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search  ( / )"
              aria-label="Search projects"
              className="w-full text-sm"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="text-muted">
                <X size={15} />
              </button>
            )}
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {allCategories.map((c) => (
            <button
              key={c}
              type="button"
              className="px-chip"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c} <span className="text-muted">{counts[c] || 0}</span>
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by status">
          {statusFilters.map((s) => (
            <button
              key={s.id}
              type="button"
              className="px-chip"
              aria-pressed={status === s.id}
              onClick={() => setStatus(s.id)}
            >
              {s.id !== 'all' && <span className={`status-${s.id} mr-1 inline-block h-2 w-2 rounded-full`} />}
              {s.label} <span className="text-muted">{statusCounts[s.id] || 0}</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="px-card mt-8 p-8 text-center">
            <p className="font-bold text-ink">
              No projects match{query.trim() && ` “${query.trim()}”`}
              {category !== 'All' && ` in ${category}`}
              {status !== 'all' && ` with status ${statusFilters.find((f) => f.id === status).label.toLowerCase()}`}.
            </p>
            <button
              type="button"
              className="px-btn mt-4"
              onClick={() => {
                setQuery('')
                setCategory('All')
                setStatus('all')
              }}
            >
              Show all {projects.length}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <div key={p.id} className="slide-in" style={{ animationDelay: `${Math.min(i, 8) * 0.05}s` }}>
                <ProjectCard project={p} onOpen={setOpenId} />
              </div>
            ))}
          </div>
        )}
      </div>

      {openProject && (
        <ProjectDetailModal
          project={openProject}
          onClose={() => setOpenId(null)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
          onSelect={setOpenId}
        />
      )}
    </section>
  )
}
