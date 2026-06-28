import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import sideVideo from '../video/hero2.mp4';
import '../Css/Adopt.css';

function Adopt() {
  const location = useLocation();
  const selectedPet = location.state?.pet || null;

  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', address: '',
    housingType: 'House', hasPets: 'No', adoptedBefore: 'No',
    contactTime: 'Morning', message: ''
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', { pet: selectedPet?.name || 'Not specified', ...formData });
    setShowSuccess(true);
  };

  return (
    <div className="adopt-page">
      <div className="adopt-grid">

        {/* LEFT — Video / Brand Panel */}
        <div className="adopt-visual-panel">
          <video autoPlay loop muted playsInline className="adopt-video">
            <source src={sideVideo} type="video/mp4" />
          </video>
          <div className="adopt-visual-overlay"></div>

          <div className="adopt-visual-content">
            <img src="/main.png" alt="Pawsitively Yours" className="adopt-logo" />
            <h2 className="adopt-visual-title">Every Adoption<br />Starts With a Story</h2>
            <p className="adopt-visual-text">
              Fill out this short application and our team will reach out within 48 hours to begin your journey together.
            </p>
            <ul className="adopt-trust-list">
              <li><i className="fa-solid fa-shield-heart"></i> Vet-checked &amp; vaccinated pets</li>
              <li><i className="fa-solid fa-clipboard-check"></i> Home-check support included</li>
              <li><i className="fa-solid fa-hand-holding-heart"></i> Lifetime adoption guidance</li>
            </ul>
          </div>
        </div>

        {/* RIGHT — Form Panel */}
        <div className="adopt-form-panel">
          <div className="adopt-form-wrapper">
            <p className="adopt-eyebrow"><i className="fa-solid fa-paw me-2"></i>Adoption Application</p>
            <h1 className="adopt-heading">
              {selectedPet ? `Let's bring ${selectedPet.name} home` : "Let's find your new best friend"}
            </h1>
            <p className="adopt-subheading">Tell us a little about yourself, and we'll take care of the rest.</p>

            {selectedPet && (
              <div className="selected-pet-card">
                <img src={selectedPet.image} alt={selectedPet.name} className="selected-pet-img" />
                <div className="selected-pet-info">
                  <h5>{selectedPet.name}</h5>
                  <span>{selectedPet.breed} &bull; {selectedPet.age}</span>
                </div>
                <Link to="/pets" className="change-pet-link">Change</Link>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4">
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label"><i className="fa-regular fa-user me-2"></i>Full Name</label>
                  <input type="text" name="fullName" className="form-control" onChange={handleChange} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label"><i className="fa-regular fa-envelope me-2"></i>Email Address</label>
                  <input type="email" name="email" className="form-control" onChange={handleChange} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label"><i className="fa-solid fa-phone me-2"></i>Phone Number</label>
                  <input type="tel" name="phone" className="form-control" onChange={handleChange} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label"><i className="fa-solid fa-house me-2"></i>Housing Type</label>
                  <select name="housingType" className="form-select" onChange={handleChange}>
                    <option value="House">Independent House</option>
                    <option value="Apartment">Apartment / Flat</option>
                    <option value="PG">PG / Shared Accommodation</option>
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label"><i className="fa-solid fa-location-dot me-2"></i>Current Address</label>
                  <textarea name="address" className="form-control" rows="2" onChange={handleChange} required></textarea>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Do you have other pets?</label>
                  <div className="d-flex gap-3 pets-radio-group">
                    <label className="radio-pill"><input type="radio" name="hasPets" value="Yes" onChange={handleChange} /> Yes</label>
                    <label className="radio-pill"><input type="radio" name="hasPets" value="No" onChange={handleChange} defaultChecked /> No</label>
                  </div>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Adopted a pet before?</label>
                  <div className="d-flex gap-3 pets-radio-group">
                    <label className="radio-pill"><input type="radio" name="adoptedBefore" value="Yes" onChange={handleChange} /> Yes</label>
                    <label className="radio-pill"><input type="radio" name="adoptedBefore" value="No" onChange={handleChange} defaultChecked /> No</label>
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label"><i className="fa-regular fa-clock me-2"></i>Best Time to Contact</label>
                  <select name="contactTime" className="form-select" onChange={handleChange}>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                  </select>
                </div>

                <div className="col-12">
                  <label className="form-label"><i className="fa-regular fa-message me-2"></i>Why do you want to adopt?</label>
                  <textarea name="message" className="form-control" rows="3" onChange={handleChange} required></textarea>
                </div>

                <div className="col-12 mt-4">
                  <button type="submit" className="btn w-100 adopt-submit-btn">
                    Submit Application <i className="fa-solid fa-arrow-right ms-2"></i>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Success Popup Modal */}
      {showSuccess && (
        <div className="success-modal-backdrop">
          <div className="success-modal-card">
            <i className="fa-solid fa-circle-check"></i>
            <h2>Application Sent!</h2>
            <p>
              Thank you for applying{selectedPet ? ` to adopt ${selectedPet.name}` : ''}. Our team will review your
              details and reach out within 48 hours.
            </p>
            <div className="d-flex gap-2 justify-content-center mt-3">
              <Link to="/pets" className="btn adopt-submit-btn">Browse More Pets</Link>
              <Link to="/" className="btn adopt-submit-btn-outline">Back to Home</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Adopt;
