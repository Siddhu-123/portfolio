import Arrow from './Arrow'

// Four columns of three slices. Each image is scaled and shifted so its horizon (`h`, 0 top to 1
// bottom) lands on the same line across the page, with `x` as the point kept in the middle.
// `stack` lays the three on top of each other instead, for screenshots, which are wide.
const LINE = 0.6

export default function Strip({ columns, stack = false }) {
  return (
    <div className={`strip g4${stack ? ' stack' : ''}`} style={{ '--line': `${LINE * 100}%` }}>
      {columns.map((c, ci) => (
        <div className="strip-col" key={c.label} style={{ '--c': c.color }}>
          <div className="slices">
            {c.slices.map((s, i) => {
              const size = Math.max(LINE / s.h, (1 - LINE) / (1 - s.h))
              const hang = { height: `${size * 100}%`, top: `${(LINE - s.h * size) * 100}%`, transform: `translateX(-${s.x * 100}%)` }
              const Tag = s.href ? 'a' : 'button'
              return (
                <Tag
                  key={s.key}
                  className="slice"
                  type={s.href ? undefined : 'button'}
                  href={s.href}
                  onClick={s.onOpen}
                  aria-label={s.label}
                  style={{ '--i': ci * 3 + i, backgroundColor: s.bg }}
                >
                  <img
                    src={s.src}
                    srcSet={s.srcSet}
                    sizes={s.srcSet && '900px'}
                    alt=""
                    decoding="async"
                    style={stack ? undefined : hang}
                  />
                  <span aria-hidden="true">{s.caption || s.label}</span>
                </Tag>
              )
            })}
          </div>
          <a className="strip-label" href={c.href} onClick={c.onClick}>
            {c.label} <b>{c.count} <Arrow dir={c.dir} /></b>
          </a>
        </div>
      ))}
    </div>
  )
}
