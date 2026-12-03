import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { coursework } from '../data/dossier'
import SectionHeading from './SectionHeading'

const years = [...new Set(coursework.map((c) => c.year))]
const gradeLabel = { HD: 'High Distinction', D: 'Distinction', C: 'Credit', Pass: 'Pass' }

export default function CourseworkSection() {
  const [open, setOpen] = useState(null)

  return (
    <section id="coursework" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading
          title="Coursework"
          subtitle="Master of AI & Machine Learning, University of Adelaide: every course and what I built in it."
        />
        {years.map((year) => (
          <div key={year} className="mt-8">
            <h3 className="font-display text-2xl text-ink">{year}</h3>
            {/* items-start: opening one card must not stretch its neighbour in the row */}
            <div className="mt-3 grid items-start gap-4 md:grid-cols-2">
          {coursework.filter((c) => c.year === year).map((c) => {
            const isOpen = open === c.id
            return (
              <div key={c.id} className="px-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : c.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left"
                >
                  <span>
                    <span className="block font-mono text-[11px] font-bold text-muted">{c.code}</span>
                    <span className="block font-display text-xl text-ink">{c.title}</span>
                    <span className="text-xs font-bold text-muted">{c.tag}</span>
                  </span>
                  <span className="ml-auto shrink-0">
                    <span className={`px-pill ${c.grade ? 'status-completed' : 'status-progress'}`}>
                      {c.grade ? gradeLabel[c.grade] : 'In progress'}
                    </span>
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-ink transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <ul className="space-y-1.5 border-t border-line px-4 py-3">
                    {c.items.map((it) => (
                      <li key={it} className="flex gap-2 text-sm text-ink-soft">
                        <span className="text-hot">★</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
