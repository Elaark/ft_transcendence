import { Link } from "react-router-dom"
import "../styles/Footer.css"

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-inner">
        <span className="footer-brand">Luigi Jack</span>
        <nav className="footer-links">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/rules">Game Rules</Link>
        </nav>
        <span className="footer-copy">© 2026 — 42 Project</span>
      </div>
    </footer>
  )
}
