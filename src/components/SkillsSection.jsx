import { skills } from '../data/dossier'
import Arrow from '../shared/Arrow'
import Head from '../shared/Head'

// One row per area, everything visible at once.
// The skills used most (accent) lead each row in large type; the rest follow, quieter.
export default function SkillsSection() {
  return (
    <section id="skills" className="field sky">
      <div className="wrap">
        <Head title="Skills" note="Large type marks what I use most; the rest I have worked with.">
          <a className="go" href="#projects">Skip to Projects <Arrow /></a>
        </Head>
        <dl className="rows">
          {skills.map((s) => (
            <div key={s.domain} className="row g4">
              <dt>{s.domain}</dt>
              <dd className="big t2">{s.accent.join(', ')}</dd>
              <dd className="soft small">{s.items.filter((it) => !s.accent.includes(it)).join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
