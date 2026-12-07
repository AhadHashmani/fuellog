import { NavLink } from 'react-router-dom'
import './Header.css'

// Site title and navigation links shown on every page
function Header() {
  return (
    <header className="header">
      <h1 className="header-title">FuelLog</h1>
      <nav className="header-nav" aria-label="Main">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/workouts">Workouts</NavLink>
        <NavLink to="/nutrition">Nutrition</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  )
}

export default Header
