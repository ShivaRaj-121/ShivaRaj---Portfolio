import { useReveal } from "../hooks/useReveal";
import "../styles/Contact.css";
import {
  FaGoogle,
  FaPhoneAlt,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

const CONTACTS = [
  {
    label: "Email",
    value: "shivarajgoudapiddanagoudra@gmail.com",
    href: "mailto:shivarajgoudapiddanagoudra@gmail.com",
    icon: <FaGoogle />,
  },
  {
    label: "Phone",
    value: "+91 7829133936",
    href: "tel:+917829133936",
    icon: <FaPhoneAlt />,
  },
  {
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: "https://wa.me/917829133936",
    icon: <FaWhatsapp />,
  },
  {
    label: "LinkedIn",
    value: "shivarajgouda-piddanagoudra",
    href: "https://linkedin.com/in/shivarajgouda-piddanagoudra",
    icon: <FaLinkedin />,
  },
  {
    label: "GitHub",
    value: "shivaraj-121",
    href: "https://github.com/ShivaRaj-121",
    icon: <FaGithub />,
  },
];

export default function Contact() {
  const ref = useReveal();

  return (
    <section id="contact" ref={ref}>
      <div className="container">
        <div className="contact-box reveal">
          <div className="contact-glow" aria-hidden="true" />

          <div className="eyebrow">contact</div>

          <h2 className="section-title">
            Let's build something
            <br />
            <span className="glow-text">full-stack.</span>
          </h2>

          <p className="section-sub" style={{ marginBottom: "40px" }}>
            Currently open to Python Full Stack Developer roles in Bengaluru and
            remote. Reach out — I usually reply within a day.
          </p>

          <div className="contact-grid">
            {CONTACTS.map((c) => (
              <a
                key={c.label}
                className="contact-card"
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="contact-icon">{c.icon}</div>

                <div>
                  <span className="contact-label mono-tag">{c.label}</span>
                  <span className="contact-value">{c.value}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
