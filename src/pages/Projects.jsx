import { useReveal } from "../hooks/useReveal";
import { projects } from "../data/projects";
import "../styles/Projects.css";

export default function Projects() {
  const ref = useReveal();

  return (
    <section id="projects" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">projects</div>
          <h2 className="section-title">Things I've shipped</h2>
          <p className="section-sub">
            Two full-stack builds that pair a Django backend with a React or
            JS-driven frontend, each solving a real, non-trivial problem.
          </p>
        </div>

        <div className="projects-list">
          {projects.map((p, i) => (
            <article
              className="project-card reveal"
              key={p.id}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="project-window-bar">
                <span className="win-dot" style={{ background: "#FF5F57" }} />
                <span className="win-dot" style={{ background: "#FEBC2E" }} />
                <span className="win-dot" style={{ background: "#28C840" }} />
                <span className="project-window-title mono-tag">
                  {p.id}.jsx
                </span>
                <span className="project-year mono-tag">{p.year}</span>
              </div>

              <div className="project-body">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>

                <ul className="project-points">
                  {p.points.map((pt) => (
                    <li key={pt}>
                      <span className="project-arrow">→</span> {pt}
                    </li>
                  ))}
                </ul>

                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span className="project-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-stack">
                  {p.stack.map((s) => (
                    <span className="project-stack-item" key={s.name}>
                      <i className={s.icon}></i> {s.name}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
