const TURN = { down: 0, up: 180, right: -90, left: 90, out: -135 }

export default function Arrow({ dir = 'down' }) {
  return (
    <svg className="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M8 1v13M2 8l6 6 6-6" transform={`rotate(${TURN[dir]} 8 8)`} />
    </svg>
  )
}
