import { useReveal } from '../hooks/useReveal'
import { skillGroups } from '../data/skills'
import '../styles/Skills.css'

export default function Skills() {
  const ref = useReveal()

  return (
    <section id="skills" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">tech stack</div>
          <h2 className="section-title">Skills, grouped by layer</h2>
          <p className="section-sub">
            The tools I reach for across the stack — from the interface a user sees to the
            database and APIs underneath it.
          </p>
        </div>

        <div className="skills-groups">
          {skillGroups.map((group, gi) => (
            <div className="skills-group reveal" key={group.label} style={{ transitionDelay: `${gi * 0.08}s` }}>
              <div className="skills-group-label">
                <span className="skills-group-bar" style={{ background: group.accent }} />
                {group.label}
              </div>
              <div className="skills-cards">
                {group.items.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} accent={group.accent} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillCard({ skill, accent }) {
  const handleMove = (e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    card.style.setProperty('--rx', `${(-y * 12).toFixed(2)}deg`)
    card.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`)
  }
  const handleLeave = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      className="skill-card"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ '--accent': accent }}
    >
      <i className={skill.icon} aria-hidden="true"></i>
      <span>{skill.name}</span>
    </div>
  )
}
