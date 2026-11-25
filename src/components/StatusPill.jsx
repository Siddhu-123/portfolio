export default function StatusPill({ project }) {
  return <span className={`px-pill status-${project.status}`}>{project.statusLabel}</span>
}
