import { colorOf } from '../data/status'

export default function StatusPill({ project }) {
  return (
    <span className="status">
      <i className="dot" style={{ '--c': colorOf(project) }} />
      {project.statusLabel}
    </span>
  )
}
