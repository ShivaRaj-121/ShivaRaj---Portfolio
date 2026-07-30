import '../styles/Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="mono-tag">© {new Date().getFullYear()} Shivarajgouda Piddanagoudra</span>
        <span className="mono-tag footer-built">built with React.js — designed &amp; animated from scratch</span>
      </div>
    </footer>
  )
}
