import React, { useState } from 'react';
import '../Css/ContactUs.css'; // This ensures your styles are applied

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="contact-wrapper">
      <div className="contact-container">
        
        {/* Left Side: Info & Image */}
        <div className="contact-left">
          <div className="contact-text">
            <h2>Get in Touch</h2>
            <p>We are here to help. Whether you have questions about adoption or need support, our team is ready to assist you.</p>
          </div>
          <div className="contact-visual">
            <img 
              src="https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=800&h=600&q=80" 
              alt="Happy pet owner" 
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=800&h=600&q=80'; }}
            />
          </div>
        </div>

        {/* Right Side: The Form */}
        <div className="contact-right">
          {submitted ? (
            <div className="success-message">
              <h3>Message Sent!</h3>
              <p>Thank you. We will get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <div className="row-inputs">
                <input type="text" placeholder="Full Name" required />
                <input type="tel" placeholder="Phone Number" required />
              </div>
              <input type="email" placeholder="Email Address" required />
              <select required>
                <option value="">Inquiry Type</option>
                <option value="adoption">Adoption Inquiry</option>
                <option value="volunteer">Volunteer With Us</option>
              </select>
              <textarea placeholder="Your Message" rows="6" required></textarea>
              <button type="submit">Send Message</button>
            </form>
          )}
        </div>
      </div>

      {/* Footer Contact Details */}
      <div className="contact-footer-info">
        <div>
            <h4>Visit Us</h4>
            <p>123 Shelter Lane, Mumbai</p>
        </div>
        <div>
            <h4>Email Us</h4>
            <p>contact@pawsitively.com</p>
        </div>
        <div>
            <h4>Call Us</h4>
            <p>+91 98765 43210</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;