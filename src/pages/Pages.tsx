import { useState } from 'react'
import { profile } from '../data/profile'
import { skillGroups } from '../data/skills'
import { experience } from '../data/experience'
import ProjectList from '../components/projects/ProjectList'

export function About() {
  return <section className="page-content">
    <p className="eyebrow">user profile / about</p>
    <h1>About</h1>
    <p className="page-lead">{profile.about[0]}</p>
    <p>{profile.about[1]}</p>
    <dl className="key-values">
      <div><dt>role</dt><dd>{profile.role}</dd></div>
      <div><dt>focus</dt><dd>{profile.focus}</dd></div>
      <div><dt>currently learning</dt><dd>{profile.currentlyLearning}</dd></div>
      <div><dt>location</dt><dd>{profile.location}</dd></div>
    </dl>
  </section>
}

export function Projects() {
  return <section className="page-content"><p className="eyebrow">directory / projects</p><h1>Projects</h1><p className="page-lead">A directory of selected software projects, their purpose and implementation details.</p><ProjectList /></section>
}

export function Stack() {
  return <section className="page-content">
    <p className="eyebrow">inventory / technical stack</p><h1>Stack</h1>
    <p className="page-lead">This list is limited to technologies named in the current project records. I will add proficiency levels after reviewing what I can discuss in an interview.</p>
    <div className="stack-groups">{skillGroups.map(group => <section className="stack-group" key={group.name}>
      <h2>{group.name}</h2>
      {group.items.length ? group.items.map(item => <div className="stack-item" key={item.name}><span>{item.name}</span><span>{item.level}</span></div>) : <div className="stack-item"><span>[todo]</span><span>[todo]</span></div>}
    </section>)}</div>
  </section>
}

export function Experience() {
  return <section className="page-content">
    <p className="eyebrow">log / experience</p><h1>Experience</h1>
    <p className="page-lead">A chronological record of selected work and technical activity.</p>
    <div className="experience-list">{experience.map((entry, index) => <article className="experience-entry" key={`${entry.title}-${index}`}>
      <time>{entry.date}</time><div><span className="eyebrow">{entry.type}</span><h2>{entry.title}</h2><p>{entry.detail}</p></div>
    </article>)}</div>
  </section>
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    if (!profile.email || !navigator.clipboard) return
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }
  const hasLinks = Boolean(profile.email || profile.github || profile.linkedin)
  return <section className="page-content">
    <p className="eyebrow">communication / contact</p><h1>Contact</h1>
    <p className="page-lead">{hasLinks ? 'Use one of the contact details below.' : 'Contact details: [todo]'}</p>
    <dl className="key-values">
      {profile.email && <div><dt>email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a><button type="button" onClick={copy}>{copied ? 'copied' : 'copy'}</button></dd></div>}
      {profile.github && <div><dt>github</dt><dd><a href={profile.github} target="_blank" rel="noreferrer">profile ↗</a></dd></div>}
      {profile.linkedin && <div><dt>linkedin</dt><dd><a href={profile.linkedin} target="_blank" rel="noreferrer">profile ↗</a></dd></div>}
    </dl>
  </section>
}
