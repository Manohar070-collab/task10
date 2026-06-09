import { NavLink } from "react-router-dom";

function Navbar() {
  const linkClass = ({ isActive }) => (isActive ? "active" : "");

  return (
    <nav className="navbar">
      <NavLink to="/" end className={linkClass}>
        Home
      </NavLink>

      <NavLink to="/about" className={linkClass}>
        About
      </NavLink>

      <NavLink to="/services" className={linkClass}>
        Services
      </NavLink>

      <NavLink to="/contact" className={linkClass}>
        Contact
      </NavLink>

      <NavLink to="/profile" className={linkClass}>
        Profile
      </NavLink>
    </nav>
  );
}

export default Navbar;