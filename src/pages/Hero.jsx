import { useEffect, useState } from "react";
import "../styles/Hero.css";

const ROLES = [
  "Python Full Stack Developer",
  "Django REST API Builder",
  "React.js Frontend Engineer",
  "AI-Integrated Web Apps",
];

function useTypewriter(words, typeSpeed = 55, deleteSpeed = 30, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(
        () => {
          setText((t) =>
            deleting
              ? current.slice(0, t.length - 1)
              : current.slice(0, t.length + 1),
          );
        },
        deleting ? deleteSpeed : typeSpeed,
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(ROLES);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow">bengaluru, india — available for hire</div>
          <h1 className="hero-name">
            Shivarajgouda
            <br />
            <span className="glow-text">Piddanagoudra</span>
          </h1>
          <div className="hero-role">
            <span className="mono-tag">$</span> {typed}
            <span className="caret">_</span>
          </div>
          <p className="hero-desc">
            BCA graduate building scalable full-stack applications with Django,
            React.js and MySQL — with hands-on experience wiring machine
            learning and Google Gemini AI into production-style systems.
          </p>
          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() => scrollTo("projects")}
            >
              view_projects()
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => scrollTo("contact")}
            >
              get_in_touch()
            </button>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-num">8.73</span>
              <span className="hero-stat-label">CGPA</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num">2+</span>
              <span className="hero-stat-label">Full-Stack Projects</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num">10+</span>
              <span className="hero-stat-label">Technologies</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <StackPipeline />
        </div>
      </div>

      <button
        className="scroll-cue"
        onClick={() => scrollTo("about")}
        aria-label="Scroll down"
      >
        <span className="mono-tag">scroll</span>
        <span className="scroll-cue-line" />
      </button>
    </section>
  );
}

/* Signature element: an animated request pipeline showing how data
   flows through the actual layers of the candidate's stack. */
function StackPipeline() {
  const layers = [
    {
      label: "React.js UI",
      sub: "components · state",
      color: "var(--react-cyan)",
    },
    {
      label: "Django REST API",
      sub: "auth · CRUD · views",
      color: "var(--django-green)",
    },
    {
      label: "MySQL + ML Model",
      sub: "data · Random Forest",
      color: "var(--amber)",
    },
    { label: "Gemini AI", sub: "generated insights", color: "var(--violet)" },
  ];

  return (
    <div
      className="pipeline"
      role="img"
      aria-label="Animated diagram of request flow through React, Django, MySQL and Gemini AI"
    >
      <svg
        className="pipeline-line"
        viewBox="0 0 40 420"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line
          x1="20"
          y1="10"
          x2="20"
          y2="410"
          stroke="url(#pipeGrad)"
          strokeWidth="2"
          strokeDasharray="2 6"
        />
        <defs>
          <linearGradient id="pipeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--react-cyan)" />
            <stop offset="40%" stopColor="var(--django-green)" />
            <stop offset="70%" stopColor="var(--amber)" />
            <stop offset="100%" stopColor="var(--violet)" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => (
          <circle
            key={i}
            r="4"
            fill="var(--react-cyan)"
            className="pipeline-dot"
          >
            <animateMotion
              dur="3.2s"
              begin={`${i * 0.8}s`}
              repeatCount="indefinite"
              path="M20,10 L20,410"
            />
            <animate
              attributeName="r"
              values="4;5;4"
              dur="1.6s"
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </svg>

      {layers.map((layer, i) => (
        <div
          className="pipeline-node"
          key={layer.label}
          style={{ animationDelay: `${i * 0.15}s` }}
        >
          <span
            className="pipeline-dot-static"
            style={{
              background: layer.color,
              boxShadow: `0 0 14px ${layer.color}`,
            }}
          />
          <div className="pipeline-node-text">
            <span
              className="pipeline-node-label"
              style={{ color: layer.color }}
            >
              {layer.label}
            </span>
            <span className="pipeline-node-sub mono-tag">{layer.sub}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
