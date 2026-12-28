import { profiles } from '../data/dossier'
import Arrow from '../shared/Arrow'
import Head from '../shared/Head'

export default function PositioningSection() {
  return (
    <section id="focus" className="field">
      <div className="wrap">
        <Head title="Focus" note="The kinds of roles my work lines up with.">
          <a className="go" href="#coursework">Skip to Coursework <Arrow /></a>
        </Head>
        <div className="g4 pairs">
          {profiles.map((p) => (
            <div key={p.id} className="row t2">
              <h3>{p.title}</h3>
              <p className="soft">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
