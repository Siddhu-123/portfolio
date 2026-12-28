import { useState } from 'react'
import SiteHeader from './shared/SiteHeader'
import SiteFooter from './shared/SiteFooter'
import Hero from './components/Hero'
import ProjectsSection from './components/ProjectsSection'
import CourseworkSection from './components/CourseworkSection'
import SkillsSection from './components/SkillsSection'
import ExperienceSection from './components/ExperienceSection'
import PositioningSection from './components/PositioningSection'
import { photosUrl } from './data/photos'

const links = [
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#focus', label: 'Focus' },
  { href: '#coursework', label: 'Coursework' },
]

const elsewhere = [
  { label: 'GitHub', url: 'https://github.com/Siddhu-123' },
  {
    label: 'Secret Password Generator',
    url: 'https://chromewebstore.google.com/detail/secret-password-generator/mfgnlfigpdcgfmndaljciagcgjiicnal',
  },
  { label: 'Behance', url: 'https://www.behance.net/gallery/184968613/my-UIUX-portfolio' },
]

function App() {
  // shared by the opening strip and the project list
  const [status, setStatus] = useState('all')
  const [openId, setOpenId] = useState(null)

  return (
    <>
      <SiteHeader photosUrl={photosUrl} links={links} skipTo={{ href: '#projects', label: 'Skip to projects' }} />
      <main id="top">
        <Hero onStatus={setStatus} onOpen={setOpenId} />
        <SkillsSection />
        <ProjectsSection status={status} setStatus={setStatus} openId={openId} setOpenId={setOpenId} />
        <ExperienceSection />
        <PositioningSection />
        <CourseworkSection />
      </main>
      <SiteFooter links={elsewhere}>
        <br />Disclaimer: AI tools were used for assistance with code completion and automation only.
      </SiteFooter>
    </>
  )
}

export default App
