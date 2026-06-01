import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo-container">
        <img
          src={logo}
          alt="Melri"
          className="logo-image"
        />

        <h1 className="logo-text">MELRI</h1>
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">Inicio</Link>
        </li>

        <li>
          <Link to="/productos">Productos</Link>
        </li>

        <li>
          <Link to="/conocenos">Conócenos</Link>
        </li>

      </ul>

      <a
        href="https://wa.me/5493624046000"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-btn"
      >
        📲 Pedí por WhatsApp
      </a>

    </nav>
  )
}

export default Navbar