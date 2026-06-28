import React from 'react';
import { Link } from 'react-router-dom';
import '../Css/Footer.css'; // Adjust path as needed

function Footer() {
  return (
    <footer className="custom-footer pt-5 pb-3">
      <div className="container">
        <div className="row gy-4">
          
          {/* Column 1: Brand & About */}
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand mb-3 d-flex align-items-center">
               <img src="/main.png" alt="Pawsitively Yours Logo" className="footer-logo me-2" />
              <span className="brand-text">Pawsitively_Yours</span>
            </div>
            <p className="text-muted footer-text">
              We believe every pet deserves a loving home. Our mission is to connect adorable, rescued companions with humans who will cherish them forever.
            </p>
            <div className="social-links mt-3">
              <a href="#" className="social-icon"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" className="social-icon"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="social-icon"><i className="fa-brands fa-twitter"></i></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links list-unstyled">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/pets">Browse Pets</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="col-lg-2 col-md-6">
            <h5 className="footer-title">Resources</h5>
            <ul className="footer-links list-unstyled">
              <li><Link to="/pets">Adoption Guide</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
              <li><Link to="/adopt">Adoption Form</Link></li>
              <li><Link to="/contact">Volunteer With Us</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="col-lg-4 col-md-6">
            <h5 className="footer-title">Contact Us</h5>
            <ul className="footer-contact list-unstyled footer-text text-muted">
              <li className="mb-2">
                <i className="fa-solid fa-location-dot me-2 text-primary-theme"></i>
                123 Rescue Lane, Seattle, WA 98101
              </li>
              <li className="mb-2">
                <i className="fa-solid fa-phone me-2 text-primary-theme"></i>
                (555) 123-4567
              </li>
              <li className="mb-2">
                <i className="fa-solid fa-envelope me-2 text-primary-theme"></i>
                hello@pawsitivelyyours.com
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="row mt-5">
          <div className="col-12 text-center">
            <hr className="footer-divider" />
            <p className="text-muted mb-0 copyright-text">
              &copy; {new Date().getFullYear()} Pawsitively Yours. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;