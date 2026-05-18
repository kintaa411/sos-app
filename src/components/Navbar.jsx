import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar">
      <h1 className="navbar-logo">🆘 SOS Sénégal</h1>

      <button className="hamburger" onClick={() => setOpen(!open)}>
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul className={`navbar-links ${open ? 'open' : ''}`}>
        <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
        <li><Link to="/emergency" onClick={() => setOpen(false)}>Emergency</Link></li>
        <li><Link to="/contacts" onClick={() => setOpen(false)}>Contacts</Link></li>
      </ul>
    </nav>
  )
}