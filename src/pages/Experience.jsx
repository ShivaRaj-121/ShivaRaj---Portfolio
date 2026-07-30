import { useReveal } from '../hooks/useReveal'
import '../styles/Experience.css'

const timeline = [
  {
    date: 'Oct 2024 – Nov 2024',
    title: 'Python Programming Intern',
    org: 'YBI Foundation (Virtual)',
    points: [
      'Built Python programs using OOP, file handling & exception handling',
      'Sharpened debugging skills and analytical thinking through coding assignments',
    ],
  },
  {
    date: 'Aug 2022 – Jul 2025',
    title: 'Bachelor of Computer Applications',
    org: "SME's Abdul Kalam BCA College, Gadag · CGPA 8.73",
    points: [
      'Coursework: DBMS, OOP, Software Engineering, Operating Systems, Computer Networks, Web Development',
    ],
  },
]

const certifications = [
  'Python Full Stack Development — Pentagon Space, Bengaluru',
  'Python Programming Internship — YBI Foundation',
]

export default function Experience() {
  const ref = useReveal()

  return (
    <section id="experience" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">experience & education</div>
          <h2 className="section-title">Timeline</h2>
        </div>

        <div className="timeline">
          {timeline.map((item, i) => (
            <div className="timeline-item reveal" key={item.title} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="timeline-marker">
                <span className="timeline-dot" />
                {i !== timeline.length - 1 && <span className="timeline-line" />}
              </div>
              <div className="timeline-content">
                <span className="mono-tag timeline-date">{item.date}</span>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-org">{item.org}</p>
                <ul className="timeline-points">
                  {item.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="certs reveal">
          <div className="skills-group-label" style={{marginBottom: '20px'}}>
            <span className="skills-group-bar" style={{ background: 'var(--amber)' }} />
            Certifications
          </div>
          <div className="certs-grid">
            {certifications.map((c) => (
              <div className="cert-card" key={c}>
                <span className="cert-icon">✓</span>
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
