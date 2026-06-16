import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <div className="brand-icon">👥</div>
          ContactManager
        </Link>

        <ul className="navbar-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
              All Contacts
            </NavLink>
          </li>
          <li>
            <NavLink to="/add" className={({ isActive }) => `navbar-cta ${isActive ? 'active' : ''}`}>
              + New Contact
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
