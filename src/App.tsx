import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import StatusBar, { type Theme } from './components/layout/StatusBar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import { About, Contact, Experience, Projects, Stack } from './pages/Pages'
import ProjectDetail from './components/projects/ProjectDetail'
import { profile } from './data/profile'
import { projects } from './data/projects'

const routeMeta: Record<string, { title: string; description: string }> = {
  '/': { title: '~/portfolio — Software engineer', description: 'A personal archive of software projects, backend development and technical work.' },
  '/about': { title: 'About — ~/portfolio', description: 'Background, focus areas and current learning.' },
  '/projects': { title: 'Projects — ~/portfolio', description: 'A directory of software projects and their implementation details.' },
  '/stack': { title: 'Stack — ~/portfolio', description: 'Languages, frameworks, databases and tools used in selected projects.' },
  '/experience': { title: 'Experience — ~/portfolio', description: 'A chronological record of selected projects and technical activity.' },
  '/contact': { title: 'Contact — ~/portfolio', description: 'Contact details and professional links.' },
}

function Metadata() {
  const { pathname } = useLocation()
  useEffect(() => {
    const meta = routeMeta[pathname] ?? (pathname.startsWith('/projects/') ? { title: `${projects.find(project => project.id === pathname.split('/').pop())?.title ?? 'Project'} — ~/portfolio`, description: projects.find(project => project.id === pathname.split('/').pop())?.description ?? 'Project description, implementation details and technology stack.' } : { title: 'Not found — ~/portfolio', description: 'The requested page was not found.' })
    document.title = meta.title
    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector)
      if (!element) {
        element = document.createElement('meta')
        const [key, name] = attribute.split(':')
        element.setAttribute(key, name)
        document.head.appendChild(element)
      }
      element.content = value
    }
    setMeta('meta[name="description"]', 'name:description', meta.description)
    setMeta('meta[property="og:title"]', 'property:og:title', meta.title)
    setMeta('meta[property="og:description"]', 'property:og:description', meta.description)
    setMeta('meta[name="twitter:card"]', 'name:twitter:card', 'summary_large_image')
    setMeta('meta[property="og:image"]', 'property:og:image', `${window.location.origin}/hero-dithered.webp`)
    setMeta('meta[name="twitter:image"]', 'name:twitter:image', `${window.location.origin}/hero-dithered.webp`)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = `${window.location.origin}${pathname}`
  }, [pathname])
  return null
}

function PersonStructuredData() {
  useEffect(() => {
    const node = document.getElementById('person-jsonld')
    if (!node) return
    node.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.role,
      url: window.location.origin,
      sameAs: [profile.github, profile.linkedin].filter(Boolean),
    })
  }, [])
  return null
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === 'day' ? 'day' : 'night')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // Storage may be unavailable in private contexts.
    }
  }, [theme])
  return <>
    <Metadata />
    <PersonStructuredData />
    <a className="skip-link" href="#main-content">skip to content</a>
    <div className="site-shell">
      <StatusBar theme={theme} onThemeToggle={() => setTheme(current => current === 'night' ? 'day' : 'night')} />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/stack" element={<Stack />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<section className="page-content"><p className="eyebrow">error / 404</p><h1>Not found</h1><Link to="/">return home ↗</Link></section>} />
        </Routes>
      </main>
      <Footer />
    </div>
  </>
}
