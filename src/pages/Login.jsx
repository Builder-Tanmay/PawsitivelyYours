import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import sideVideo from '../video/hero2.mp4';
import '../Css/Auth.css';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // After login, go back to where user originally tried to visit (e.g. /adopt)
  const from = location.state?.from?.pathname || '/';

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Get registered users from localStorage
    const users = JSON.parse(localStorage.getItem('py_users') || '[]');
    const matched = users.find(
      (u) => u.email === formData.email && u.password === formData.password
    );
    

    if (!matched) {
      setError('Incorrect email or password. Please try again.');
      return;
    }

    login({ name: matched.name, email: matched.email });
    navigate(from, { replace: true });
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
            <h2 className="auth-visual-title">Welcome Back,<br />Pet Lover</h2>
            <p className="auth-visual-text">
              Your next best friend is just a login away. Sign in to continue your adoption journey.
            </p>
            <ul className="auth-trust-list">
              <li><i className="fa-solid fa-shield-heart"></i> 5,000+ pets adopted</li>
              <li><i className="fa-solid fa-clipboard-check"></i> Safe & verified process</li>
              <li><i className="fa-solid fa-hand-holding-heart"></i> Lifetime post-adoption support</li>
            </ul>
          </div>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="auth-form-panel">
          <div className="auth-form-wrapper">
            <p className="auth-eyebrow"><i className="fa-solid fa-paw me-2"></i>Pawsitively Yours</p>
            <h1 className="auth-heading">Sign In</h1>
            <p className="auth-subheading">Don't have an account? <Link to="/signup" className="auth-switch-link">Create one free</Link></p>

            {error && (
              <div className="auth-error">
                <i className="fa-solid fa-circle-exclamation me-2"></i>{error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4">
              <div className="mb-3">
                <label className="form-label"><i className="fa-regular fa-envelope me-2"></i>Email Address</label>
                <input type="email" name="email" className="form-control" onChange={handleChange} required />
              </div>
              <div className="mb-4">
                <label className="form-label"><i className="fa-solid fa-lock me-2"></i>Password</label>
                <input type="password" name="password" className="form-control" onChange={handleChange} required />
              </div>
              <button type="submit" className="btn w-100 auth-submit-btn">
                Sign In <i className="fa-solid fa-arrow-right ms-2"></i>
              </button>
            </form>

            <p className="auth-footer-note mt-4">
              New here? <Link to="/signup" className="auth-switch-link">Register and start adopting</Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
