import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProjectsSection from './components/ProjectsSection'
import CourseworkSection from './components/CourseworkSection'
import SkillsSection from './components/SkillsSection'
import ExperienceSection from './components/ExperienceSection'
import PositioningSection from './components/PositioningSection'
import Footer from './components/Footer'

// Same key and rule as the inline script in index.html, so the first paint and React agree.
const THEME_KEY = 'theme'

const initialDark = () => {
  try {
    localStorage.removeItem('theme-dark') // legacy duplicate key
    const stored = localStorage.getItem(THEME_KEY)
    if (stored === 'dark' || stored === 'light') return stored === 'dark'
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function App() {
  const [dark, setDark] = useState(initialDark)

  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', dark)
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light')
    } catch {
      /* storage unavailable */
    }
  }, [dark])

  return (
    <div className="min-h-screen font-sans antialiased">
      <Navbar dark={dark} onToggleTheme={() => setDark((d) => !d)} />
      <main>
        <Hero />
        <ProjectsSection />
        <CourseworkSection />
        <SkillsSection />
        <ExperienceSection />
        <PositioningSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
