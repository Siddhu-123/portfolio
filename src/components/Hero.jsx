import Arrow from '../shared/Arrow'
import { FitTitle } from '../shared/Head'
import Strip from '../shared/Strip'
import { projects } from '../data/projects'
import { hasStatus, statuses } from '../data/status'

const LINES = ['Applied AI, vision', '& macOS tools']

// three screenshots per column
const SHOTS = {
  live: ['divvzen', 'detpass', 'recipe-posters'],
  completed: ['nft-marketplace', 'rlhf-ppo-dpo', 'whatsapp-viewer'],
  progress: ['glasses-clipon', 'techtopia', 'sa-water'],
  prototype: ['lightroom-web', 'pixelanimate', 'roots-archive'],
}

export default function Hero({ onStatus, onOpen }) {
  const columns = statuses.map((s) => ({
    label: s.label,
    count: projects.filter((p) => hasStatus(p, s.id)).length,
    color: s.color,
    href: '#projects',
    onClick: () => onStatus(s.id),
    slices: SHOTS[s.id].map((id) => {
      const p = projects.find((q) => q.id === id)
      const name = p.title.split(':')[0]
      return { key: id, src: `${import.meta.env.BASE_URL}${p.media.poster}`, label: `Open project: ${name}`, caption: name, onOpen: () => onOpen(id) }
    }),
  }))

  return (
    <section className="hero">
      <div className="wrap">
        <FitTitle name="B S Siddhartha" lines={LINES} />
        <div className="lede g4">
          <p>
            <b>B S Siddhartha</b>
            <br />
            Open to applied AI / ML roles, Adelaide
          </p>
          <p>
            I build applied AI, computer-vision and macOS tools, from an on-device MLX screen agent to a
            self-balancing robot and a published Chrome extension.
          </p>
          <a href="#projects" className="btn solid">
            See the projects <Arrow />
          </a>
        </div>
        <Strip columns={columns} stack />
      </div>
    </section>
  )
}
