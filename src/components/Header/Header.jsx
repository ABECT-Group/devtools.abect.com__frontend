import { Link, NavLink } from 'react-router-dom'
import './Header.scss'

export default function Header({ isSidebarOpen, onMenuToggle }) {
  return (
    <header className="Header">
      <Link to="/" className="Header__logo">
        <span>Dev</span> Tools
      </Link>

      <nav className="Header__nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `Header__nav-link${isActive ? ' Header__nav-link--active' : ''}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/ai"
          className={({ isActive }) =>
            `Header__nav-link${isActive ? ' Header__nav-link--active' : ''}`
          }
        >
          Tools vs AI
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `Header__nav-link${isActive ? ' Header__nav-link--active' : ''}`
          }
        >
          About
        </NavLink>
      </nav>

      <div className="Header__right">
        <button
          className={`Header__burger${isSidebarOpen ? ' Header__burger--open' : ''}`}
          onClick={onMenuToggle}
          aria-label={isSidebarOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isSidebarOpen}
          aria-controls="sidebar-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
