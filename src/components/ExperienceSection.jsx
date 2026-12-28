import { experience } from '../data/dossier'
import Arrow from '../shared/Arrow'
import Head from '../shared/Head'

export default function ExperienceSection() {
  return (
    <section id="experience" className="field sunset">
      <div className="wrap">
        <Head title="Experience">
          <a className="go" href="#focus">Skip to Focus <Arrow /></a>
        </Head>
        <ol className="rows">
          {experience.map((e) => (
            <li key={e.role} className="row g4">
              <p>{e.period}</p>
              <h3>{e.role}</h3>
              <div className="t2">
                <p>{e.desc}</p>
                {e.link && (
                  <a href={e.link.url} target="_blank" rel="noreferrer" className="go" style={{ marginTop: 10 }}>
                    {e.link.label} <Arrow dir="out" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
