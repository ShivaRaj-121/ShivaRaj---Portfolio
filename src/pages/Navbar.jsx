import { useEffect, useState } from "react";
import "../styles/Navbar.css";

const LINKS = [
  { id: "about", label: "about" },
  { id: "skills", label: "skills" },
  { id: "projects", label: "projects" },
  { id: "experience", label: "experience" },
  { id: "contact", label: "contact" },
];

export default function Navbar() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrollTop = h.scrollTop;
      const scrollHeight = h.scrollHeight - h.clientHeight;
      setProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
      setScrolled(scrollTop > 20);

      let current = "about";
      for (const link of LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) {
          current = link.id;
        }
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="container navbar-inner">
          <button className="navbar-logo" onClick={() => handleClick("hero")}>
            <span className="logo-bracket">&lt;</span>ShivaRaj
            <span className="logo-bracket">/&gt;</span>
          </button>

          <nav className="navbar-links">
            {LINKS.map((l) => (
              <button
                key={l.id}
                className={`nav-link ${active === l.id ? "nav-link-active" : ""}`}
                onClick={() => handleClick(l.id)}
              >
                <span className="nav-index">{active === l.id ? "//" : ""}</span>
                {l.label}
              </button>
            ))}
          </nav>

          <button
            className="navbar-cta btn btn-ghost"
            onClick={() => handleClick("contact")}
          >
            hire_me()
          </button>

          <button
            className={`navbar-burger ${open ? "burger-open" : ""}`}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <div className={`navbar-mobile ${open ? "navbar-mobile-open" : ""}`}>
          {LINKS.map((l) => (
            <button key={l.id} onClick={() => handleClick(l.id)}>
              {l.label}
            </button>
          ))}
        </div>
      </header>
    </>
  );
}
