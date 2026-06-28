import { useState } from "react"; // 1. Import useState
import { NavLink } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css"; 
import "../Css/Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // 2. Track menu state

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={`navbar navbar-expand-lg navbar-light custom-navbar py-3 shadow-sm sticky-top ${isOpen ? 'bg-white' : ''}`}>
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center" to="/" onClick={closeMenu}>
          <img className="logo-image "src="/main.png" alt="Logo" />
          <span className="brand-text">Pawsitively Yours</span>
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleMenu} // 3. Use React click handler
          aria-expanded={isOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navLinks">
          <ul className="navbar-nav ms-auto" onClick={closeMenu}> {/* 4. Close menu on link click */}
            <li className="nav-item"><NavLink className="nav-link" to="/" end>Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/pets">Browse Pets</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/about">About Us</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/faqs">FAQs</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact Us</NavLink></li>
            <li className="nav-item ms-lg-2">
              <NavLink className="nav-adopt-btn" to="/adopt">
                <i className="fa-solid fa-paw me-2"></i>Adopt Now
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;