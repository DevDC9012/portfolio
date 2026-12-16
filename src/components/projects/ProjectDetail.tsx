import { Link, useParams } from 'react-router-dom'
import { projects } from '../../data/projects'
export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find(item => item.id === slug)
  if (!project) return <section className="page-content"><p className="eyebrow">error / 404</p><h1>Project not found</h1><Link to="/projects">← back to project archive</Link></section>
  return <section className="page-content">
    <p className="eyebrow">project file / {project.id}</p><h1>{project.title}</h1><p className="page-lead">{project.description}</p>
    <div className="detail-grid"><div><h2>Problem</h2><p>{project.problem}</p></div><div><h2>Solution</h2><p>{project.solution}</p></div></div>
    <dl className="key-values">
      <div><dt>stack</dt><dd>{project.stack.length ? project.stack.join(' · ') : '[todo]'}</dd></div>
      <div><dt>role</dt><dd>{project.role}</dd></div>
      <div><dt>team size</dt><dd>{project.teamSize}</dd></div>
      <div><dt>status</dt><dd>{project.status}</dd></div>
    </dl>
    {(project.githubUrl || project.demoUrl) && <div className="detail-links">{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">source repository ↗</a>}{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">live demo ↗</a>}</div>}
    <Link className="back-link" to="/projects">← all projects</Link>
  </section>
}
