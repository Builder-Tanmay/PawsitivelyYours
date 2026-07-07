import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import sideVideo from '../video/hero2.mp4';
import '../Css/Auth.css';

function SignUp() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('py_users') || '[]');

    if (users.find((u) => u.email === formData.email)) {
      setError('An account with this email already exists.');
      return;
    }

    // Save new user
    const newUser = { name: formData.name, email: formData.email, password: formData.password };
    localStorage.setItem('py_users', JSON.stringify([...users, newUser]));

    // Auto-login after signup
    login({ name: newUser.name, email: newUser.email });
    setSuccess(true);
    setTimeout(() => navigate('/pets'), 2000);
  };

  return (
    <div className="auth-page">
      <div className="auth-grid">

        {/* LEFT VIDEO PANEL */}
        <div className="auth-visual-panel">
          <video autoPlay loop muted playsInline className="auth-video">
            <source src={sideVideo} type="video/mp4" />
          </video>
          <div className="auth-visual-overlay"></div>
          <div className="auth-visual-content">
            <img src="/main.png" alt="Pawsitively Yours" className="auth-logo" />
            <h2 className="auth-visual-title">Join Our Family<br />of Pet Lovers</h2>
            <p className="auth-visual-text">
              Register in seconds and unlock the ability to browse, connect, and adopt your perfect pet.
            </p>
            <ul className="auth-trust-list">
              <li><i className="fa-solid fa-shield-heart"></i> Free to register</li>
              <li><i className="fa-solid fa-paw"></i> 20+ pets ready to meet you</li>
              <li><i className="fa-solid fa-hand-holding-heart"></i> Step-by-step adoption help</li>
            </ul>
          </div>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="auth-form-panel">
          <div className="auth-form-wrapper">
            <p className="auth-eyebrow"><i className="fa-solid fa-paw me-2"></i>Pawsitively Yours</p>
            <h1 className="auth-heading">Create Account</h1>
            <p className="auth-subheading">Already registered? <Link to="/login" className="auth-switch-link">Sign in here</Link></p>

            {error && (
              <div className="auth-error">
                <i className="fa-solid fa-circle-exclamation me-2"></i>{error}
              </div>
            )}

            {success && (
              <div className="auth-success-banner">
                <i className="fa-solid fa-circle-check me-2"></i>
                Account created! Taking you to Browse Pets...
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4">
              <div className="mb-3">
                <label className="form-label"><i className="fa-regular fa-user me-2"></i>Full Name</label>
                <input type="text" name="name" className="form-control" onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label"><i className="fa-regular fa-envelope me-2"></i>Email Address</label>
                <input type="email" name="email" className="form-control" onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label"><i className="fa-solid fa-lock me-2"></i>Password</label>
                <input type="password" name="password" className="form-control" onChange={handleChange} required />
              </div>
              <div className="mb-4">
                <label className="form-label"><i className="fa-solid fa-lock me-2"></i>Confirm Password</label>
                <input type="password" name="confirm" className="form-control" onChange={handleChange} required />
              </div>
              <button type="submit" className="btn w-100 auth-submit-btn">
                Create Account <i className="fa-solid fa-arrow-right ms-2"></i>
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

export default SignUp;
