// The four columns of the opening strip and the status filter. "Live" cuts across the other three.
export const statuses = [
  { id: 'live', label: 'Live', color: 'var(--sky)' },
  { id: 'completed', label: 'Completed', color: 'var(--steel)' },
  { id: 'progress', label: 'In progress', color: 'var(--sunset)' },
  { id: 'prototype', label: 'Prototype', color: 'var(--deep)' },
]

export const hasStatus = (project, id) => (id === 'live' ? Boolean(project.liveUrl) : project.status === id)
export const colorOf = (project) => statuses.find((s) => s.id === project.status)?.color
