import { useReveal } from "../hooks/useReveal";
import "../styles/Experience.css";

const timeline = [
  {
    date: "Nov 2025 – May 2026",
    title: "Python Full Stack Developer Trainee",
    org: "Pentagon Space, Bengaluru",
    points: [
      "Completed intensive training in Python, Django, MySQL, React.js, HTML, CSS, and JavaScript.",
      "Developed responsive full-stack web applications using Django, React.js, and REST APIs.",
      "Worked with MySQL database design, CRUD operations, authentication, and API integration.",
      "Gained hands-on experience with Git, GitHub, debugging, and software development best practices.",
    ],
  },
  {
    date: "Oct 2024 – Nov 2024",
    title: "Python Programming Intern",
    org: "YBI Foundation (Virtual)",
    points: [
      "Built Python programs using OOP, file handling, and exception handling.",
      "Sharpened debugging skills and analytical thinking through coding assignments.",
    ],
  },
  {
    date: "Aug 2022 – Jul 2025",
    title: "Bachelor of Computer Applications",
    org: "SME's Abdul Kalam BCA College, Gadag · CGPA 8.73",
    points: [
      "Coursework: Database Management Systems, Object-Oriented Programming, Software Engineering, Operating Systems, Computer Networks, and Web Development.",
    ],
  },
];

const certifications = [
  "Python Full Stack Development — Pentagon Space, Bengaluru",
  "Python Programming Internship — YBI Foundation",
];

export default function Experience() {
  const ref = useReveal();

  return (
    <section id="experience" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">experience & education</div>
          <h2 className="section-title">Timeline</h2>
        </div>

        <div className="timeline">
          {timeline.map((item, i) => (
            <div
              className="timeline-item reveal"
              key={item.title}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="timeline-marker">
                <span className="timeline-dot" />
                {i !== timeline.length - 1 && (
                  <span className="timeline-line" />
                )}
              </div>

              <div className="timeline-content">
                <span className="mono-tag timeline-date">{item.date}</span>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-org">{item.org}</p>

                <ul className="timeline-points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="certs reveal">
          <div className="skills-group-label" style={{ marginBottom: "20px" }}>
            <span
              className="skills-group-bar"
              style={{ background: "var(--amber)" }}
            />
            Certifications
          </div>

          <div className="certs-grid">
            {certifications.map((cert) => (
              <div className="cert-card" key={cert}>
                <span className="cert-icon">✓</span>
                {cert}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
