import Arrow from './Arrow'
import { Mark } from './SiteHeader'

export default function SiteFooter({ links, children }) {
  return (
    <footer className="foot">
      <div className="wrap g4">
        <div>
          <a className="who" href="#top"><Mark />Siddhartha</a>
          <p className="soft" style={{ marginTop: 10 }}>Adelaide, Australia</p>
        </div>
        <ul>
          {links.map((l) => (
            <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer">{l.label}</a></li>
          ))}
        </ul>
        <a className="up" href="#top" style={{ gridColumnEnd: -1 }}>Back to top <Arrow dir="up" /></a>
        <small>© {new Date().getFullYear()} B S Siddhartha{children}</small>
      </div>
    </footer>
  )
}
