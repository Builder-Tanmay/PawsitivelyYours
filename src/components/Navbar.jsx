import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../Css/Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/');
  };

  return (
    <nav className={`navbar navbar-expand-lg navbar-light custom-navbar py-3 shadow-sm sticky-top ${isOpen ? 'bg-white' : ''}`}>
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center" to="/" onClick={closeMenu}>
          <img className="logo-image" src="/main.png" alt="Logo" />
          <span className="brand-text">Pawsitively Yours</span>
        </NavLink>

        <button className="navbar-toggler" type="button" onClick={toggleMenu} aria-expanded={isOpen}>
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navLinks">
          <ul className="navbar-nav ms-auto align-items-lg-center" onClick={closeMenu}>
            <li className="nav-item"><NavLink className="nav-link" to="/" end>Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/pets">Browse Pets</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/about">About Us</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/faqs">FAQs</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact Us</NavLink></li>

            {/* Adopt Now always visible */}
            <li className="nav-item ms-lg-2">
              <NavLink className="nav-adopt-btn" to="/adopt">
                <i className="fa-solid fa-paw me-2"></i>Adopt Now
              </NavLink>
            </li>

            {/* Auth area — Login/Signup OR Welcome + Logout */}
            {user ? (
              <>
                <li className="nav-item ms-lg-2">
                  <span className="nav-user-greeting">
                    <i className="fa-solid fa-circle-user me-1"></i>
                    Hi, {user.name.split(' ')[0]}
                  </span>
                </li>
                <li className="nav-item ms-lg-1">
                  <button className="nav-logout-btn" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item ms-lg-2">
                  <NavLink className="nav-login-btn" to="/login">Login</NavLink>
                </li>
                <li className="nav-item ms-lg-1">
                  <NavLink className="nav-signup-btn" to="/signup">Sign Up</NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;
