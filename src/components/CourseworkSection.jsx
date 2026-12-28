import { useState } from 'react'
import { coursework } from '../data/dossier'
import Arrow from '../shared/Arrow'
import Head from '../shared/Head'

const gradeLabel = { HD: 'High Distinction', D: 'Distinction', C: 'Credit', Pass: 'Pass' }

export default function CourseworkSection() {
  const [open, setOpen] = useState(null)

  return (
    <section id="coursework" className="field night">
      <div className="wrap">
        <Head
          title="Coursework"
          note="Master of AI & Machine Learning, University of Adelaide: every course and what I built in it."
        />
        <div className="rows">
          {coursework.map((c) => {
            const isOpen = open === c.id
            return (
              <div key={c.id} className="course">
                <button type="button" onClick={() => setOpen(isOpen ? null : c.id)} aria-expanded={isOpen} className="row g4">
                  <span className="soft">{c.code}</span>
                  <span className="t2">
                    <span className="big">{c.title}</span>
                    <span className="soft small">{c.tag}</span>
                  </span>
                  <span className="grade">
                    {c.grade ? gradeLabel[c.grade] : 'In progress'}
                    <Arrow dir={isOpen ? 'up' : 'down'} />
                  </span>
                </button>
                {isOpen && (
                  <div className="g4">
                    <ul className="course-items">
                      {c.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
