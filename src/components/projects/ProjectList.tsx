import { Link } from 'react-router-dom'
import { projects } from '../../data/projects'
export default function ProjectList() {
  return <div className="directory" aria-label="Project directory">
    <div className="directory-head"><span>name</span><span>status</span><span>stack</span><span /></div>
    {projects.map(project => <Link className="directory-row" key={project.id} to={`/projects/${project.id}`}>
      <strong>{project.title}</strong><span>{project.status}</span><span>{project.stack.length ? project.stack.join(', ') : '[todo]'}</span><span aria-hidden="true">↗</span>
    </Link>)}
  </div>
}
