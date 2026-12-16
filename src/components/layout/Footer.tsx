import { profile } from '../../data/profile'
export default function Footer() {
  return <footer className="footer"><div>~/portfolio <span>— personal archive</span></div><div className="footer-links">{profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}{profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}{profile.email && <a href={`mailto:${profile.email}`}>Email</a>}</div></footer>
}
