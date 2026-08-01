import { useReveal } from "../hooks/useReveal";
import "../styles/About.css";

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" ref={ref}>
      <div className="container">
        <div className="about-grid">
          <div className="reveal">
            <div className="eyebrow">about</div>

            <h2 className="section-title">
              Building full-stack systems
              <br />
              that connect cleanly.
            </h2>

            <p className="about-text">
              I'm a BCA graduate and Python Full Stack Developer with hands-on
              experience across Python, Django, Django REST Framework, React.js,
              and MySQL. I care about how every layer of an application talks to
              the next — clean REST APIs, well-structured databases, and
              interfaces that stay out of the user's way.
            </p>

            <p className="about-text">
              Beyond the standard stack, I've integrated machine learning models
              and Google Gemini AI into real applications — turning raw
              predictions into recommendations a person can actually use. I
              debug patiently, ship with Git/GitHub and Docker, and test what I
              build with Postman before it ships.
            </p>
          </div>

          <div className="about-card reveal reveal-delay-2">
            <div className="about-card-head mono-tag">// currently</div>

            <ul className="about-list">
              <li>
                <span
                  className="dot"
                  style={{ background: "var(--django-green)" }}
                />{" "}
                Open to Full Stack Developer roles
              </li>

              <li>
                <span
                  className="dot"
                  style={{ background: "var(--react-cyan)" }}
                />{" "}
                Based in Bengaluru, Karnataka
              </li>

              <li>
                <span className="dot" style={{ background: "var(--amber)" }} />{" "}
                Focused on Django + React + AI
              </li>
            </ul>

            <div className="about-card-divider" />

            <div className="about-card-head mono-tag">// education</div>

            <p className="about-edu-title">Bachelor of Computer Applications</p>

            <p className="about-edu-sub">
              SME's Abdul Kalam BCA College, Gadag
            </p>

            <p className="about-edu-sub">Aug 2022 – Jul 2025 · CGPA 8.73</p>

            <div className="about-card-divider" />

            <div className="about-card-head mono-tag">
              // professional training
            </div>

            <p className="about-edu-title">
              Python Full Stack Developer Trainee
            </p>

            <p className="about-edu-sub">Pentagon Space, Bengaluru</p>

            <p className="about-edu-sub">Nov 2025 – May 2026</p>
          </div>
        </div>
      </div>
    </section>
  );
}
