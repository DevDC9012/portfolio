import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { projects } from '../data/projects'

export default function Home() {
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">personal archive / software</p>
        <p className="hero-kicker">{profile.name}</p>
        <h1><span id="hero-title">Software engineer,<br /><span>mostly backend.</span></span></h1>
        <p className="hero-description">{profile.introduction}</p>
        <div className="hero-links"><Link to="/projects">browse projects ↗</Link><Link to="/about">about me ↗</Link></div>
        <div className="hero-meta"><span>focus: {profile.focus}</span><span>project entries: {projects.length}</span></div>
      </div>
    </section>
    <section className="home-note"><span aria-hidden="true">&gt;</span><p>A record of selected projects and the decisions behind them.</p></section>
    <section className="home-projects" aria-labelledby="selected-projects-title">
      <div className="section-heading-line"><span id="selected-projects-title">selected files</span><Link to="/projects">view all ↗</Link></div>
      {projects.map((project, index) => <Link to={`/projects/${project.id}`} className="home-project-row" key={project.id}><span>{String(index + 1).padStart(2, '0')}</span><strong>{project.title}</strong><span>{project.status}</span><span aria-hidden="true">↗</span></Link>)}
    </section>
  </>
}
