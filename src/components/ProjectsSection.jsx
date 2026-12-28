import { useEffect, useMemo, useRef, useState } from 'react'
import { allCategories, projects } from '../data/projects'
import { hasStatus, statuses } from '../data/status'
import Arrow from '../shared/Arrow'
import Head from '../shared/Head'
import { pack, spare } from '../shared/pack'
import ProjectDetailModal from './ProjectDetailModal'
import StatusPill from './StatusPill'

const FIRST = 9
const isWide = (p) => Boolean(p.media)

const isTypingTarget = (el) =>
  el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)

// "Notch: MacBook Notch Utility Panel" reads as a name and what it is
const split = (title) => {
  const at = title.indexOf(': ')
  return at < 0 ? [title] : [title.slice(0, at), title.slice(at + 2)]
}

function ProjectTile({ project, onOpen }) {
  const [name, what] = split(project.title)
  return (
    <article className={`project${isWide(project) ? ' t2' : ' text'}`}>
      {project.media && (
        <img src={`${import.meta.env.BASE_URL}${project.media.poster}`} alt="" loading="lazy" decoding="async" />
      )}
      <div className="project-text">
        <h3>
          <button type="button" onClick={() => onOpen(project.id)}>
            {name}
            {what && <span className="soft"> {what}</span>}
          </button>
        </h3>
        {!project.media && <p className="project-sum">{project.summary[0]}</p>}
        <p className="project-sum soft">{project.metrics}</p>
        <p className="project-foot">
          <StatusPill project={project} />
          <span className="soft">{project.categories.join(', ')}</span>
        </p>
      </div>
    </article>
  )
}

export default function ProjectsSection({ status, setStatus, openId, setOpenId }) {
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [category, setCategory] = useState('All')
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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter((p) => {
      if (category !== 'All' && !p.categories.includes(category)) return false
      if (status !== 'all' && !hasStatus(p, status)) return false
      if (!q) return true
      return [p.title, p.statusLabel, ...p.tech, ...p.summary, ...p.categories].join(' ').toLowerCase().includes(q)
    })
  }, [query, category, status])

  // Unfiltered, start with the first nine (four full rows); any search or filter shows every match.
  const browsing = !query.trim() && category === 'All' && status === 'all'
  const more = browsing && !showAll
  const shown = useMemo(() => pack(more ? filtered.slice(0, FIRST) : filtered, isWide), [filtered, more])
  const { n4, n2 } = spare(shown.reduce((n, p) => n + (isWide(p) ? 2 : 1), 0))

  // Prev/next walk the visible order; a project opened from the opening strip or from
  // "Related" that is not in the list falls back to walking all of them.
  const list = useMemo(() => pack(filtered, isWide), [filtered])
  const navList = list.some((p) => p.id === openId) ? list : projects
  const openIndex = navList.findIndex((p) => p.id === openId)
  const openProject = openIndex >= 0 ? navList[openIndex] : null

  const step = (dir) => {
    if (openIndex < 0) return
    setOpenId(navList[(openIndex + dir + navList.length) % navList.length].id)
  }

  const clear = () => {
    setQuery('')
    setCategory('All')
    setStatus('all')
  }
  const statusName = statuses.find((s) => s.id === status)?.label

  const next = more
    ? { hint: `${projects.length - FIRST} more`, label: `Show all ${projects.length} projects`, onClick: () => setShowAll(true) }
    : browsing
      ? { hint: 'That is all of them', label: 'Experience', href: '#experience' }
      : { hint: 'Clear filters', label: `All ${projects.length} projects`, onClick: clear, dir: 'up' }
  const NextTag = next.href ? 'a' : 'button'
  const nextTile = (
    <NextTag
      className={`next${n4 ? '' : ' next-bar'}`}
      href={next.href}
      type={next.href ? undefined : 'button'}
      onClick={next.onClick}
      style={{ '--n4': n4 || 4, '--n2': n2 || 2, '--c': next.href ? 'var(--cloud)' : 'var(--sky)', '--on': 'var(--fg)' }}
    >
      <span>{next.hint} <Arrow dir={next.dir} /></span>
      <span className="wide">{next.label}</span>
    </NextTag>
  )

  return (
    <section id="projects">
      <div className="filter">
        <div className="wrap">
          <div className="chips" role="group" aria-label="Filter by category">
            {allCategories.map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
                {c} <span>{counts[c] || 0}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="field">
        <div className="wrap">
          <Head title="Projects">
            <label className="search">
              <span className="sr-only">Search projects</span>
              <input ref={searchRef} type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search  ( / )" />
            </label>
          </Head>
          <div className="by-status g4" role="group" aria-label="Filter by status">
            {statuses.map((s) => (
              <button key={s.id} type="button" className="strip-label" style={{ '--c': s.color }} aria-pressed={status === s.id} onClick={() => setStatus(status === s.id ? 'all' : s.id)}>
                {s.label} <b>{projects.filter((p) => hasStatus(p, s.id)).length}</b>
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">{browsing ? '' : `${filtered.length} projects match`}</p>
          {!browsing && (
            <p className="found">
              {filtered.length === 0 ? 'No projects match' : `${filtered.length} of ${projects.length} projects`}
              {query.trim() && ` “${query.trim()}”`}
              {category !== 'All' && ` in ${category}`}
              {statusName && `, ${statusName.toLowerCase()}`}
            </p>
          )}
          <div className="projects g4">
            {shown.map((p) => (
              <ProjectTile key={p.id} project={p} onOpen={setOpenId} />
            ))}
            {n4 > 0 && nextTile}
          </div>
          {n4 === 0 && nextTile}
        </div>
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
