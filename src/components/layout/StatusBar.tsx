import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useMenuNavigation } from '../../hooks/useMenuNavigation'
import { buildDate } from '../../data/site'

export type Theme = 'day' | 'night'

const links = [
  { to: '/about', label: '[01] about' },
  { to: '/projects', label: '[02] projects' },
  { to: '/stack', label: '[03] stack' },
  { to: '/experience', label: '[04] experience' },
  { to: '/contact', label: '[05] contact' },
]

export default function StatusBar({ theme, onThemeToggle }: { theme: Theme; onThemeToggle: () => void }) {
  const [clock, setClock] = useState(() => new Date().toLocaleTimeString([], { hour12: false }))
  const navRef = useRef<HTMLElement>(null)
  useMenuNavigation(navRef)
  useEffect(() => {
    const id = window.setInterval(() => setClock(new Date().toLocaleTimeString([], { hour12: false })), 1000)
    return () => window.clearInterval(id)
  }, [])
  const nextTheme = theme === 'night' ? 'day' : 'night'
  return <header className="statusbar">
    <Link to="/" className="status-path">~/portfolio</Link>
    <span>last updated {buildDate}</span>
    <time aria-label="Local time">{clock}</time>
    <button className="theme-toggle" type="button" onClick={onThemeToggle} aria-label={`Switch to ${nextTheme} mode`} aria-pressed={theme === 'day'}>{nextTheme} mode</button>
    <nav className="status-nav" aria-label="Primary" ref={navRef}>
      {links.map((link) => <NavLink key={link.to} to={link.to} className={({ isActive }: { isActive: boolean }) => isActive ? 'is-current' : undefined}>{link.label}</NavLink>)}
    </nav>
  </header>
}
