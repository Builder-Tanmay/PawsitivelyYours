import { Link, useNavigate } from "react-router-dom";
import "../Css/Home.css";
import vid from "../video/hero.mp4";
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';


const placeholderFor = (breed) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'>
    <rect width='100%' height='100%' fill='#e8f3ef'/>
    <text x='50%' y='46%' font-family='sans-serif' font-size='90' text-anchor='middle' fill='#006064'>🐾</text>
    <text x='50%' y='62%' font-family='sans-serif' font-size='32' text-anchor='middle' fill='#006064'>${breed}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const featuredPets = [
  { id: 1, name: "Buddy", breed: "Golden Retriever", age: "3 Years", image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&h=600&q=80", traits: ["Friendly", "Active"], isNew: true, bio: "Buddy greets everyone like a long-lost friend. He loves fetch, long walks, and curling up by your feet after a big play session." },
  { id: 2, name: "Mittens", breed: "Domestic Shorthair", age: "2 Years", image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=600&h=600&q=80", traits: ["Cuddly", "Calm"], isNew: false, bio: "Mittens is a gentle lap cat who purrs the moment you sit down. Perfect for a quiet home that loves cozy evenings." },
  { id: 3, name: "Sunny", breed: "Cockatiel", age: "2 Years", image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=600&h=600&q=80", traits: ["Social", "Whistler"], isNew: true, bio: "Sunny loves to whistle along to music and will happily perch on your shoulder while you work from home." },
  { id: 4, name: "Luna", breed: "Persian Cat", age: "6 Years", image: "https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?auto=format&fit=crop&w=600&h=600&q=80", traits: ["Quiet", "Relaxed"], isNew: false, bio: "Luna is a serene companion who enjoys sunny windowsills and gentle grooming sessions. A calm presence for any home." },
];

function Home() {
  const navigate = useNavigate();
  const { user} = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [activePet, setActivePet] = useState(null);
 
  const steps = [
    { id: 1, icon: "fa-solid fa-magnifying-glass", title: "Find Your Match", description: "Browse our network of lovable pets to find the furry friend that fits perfectly into your lifestyle." },
    { id: 2, icon: "fa-regular fa-clipboard", title: "Submit Application", description: "Fill out a quick adoption form to tell us a bit about your home, experience, and what you're looking for." },
    { id: 3, icon: "fa-solid fa-hand-holding-heart", title: "Meet & Greet", description: "Schedule a visit to spend time with your potential new best friend and make sure it's a perfect match." },
    { id: 4, icon: "fa-solid fa-house-chimney", title: "Take Them Home", description: "Finalize the adoption paperwork, pay the fee, and welcome the newest member of your family!" }
  ];

  const reviews = [
    { id: 1, name: "Sarah & Buddy", text: "Adopting Buddy was the best decision of our lives. The team at Pawsitively Yours made the whole process incredibly smooth and supportive!", image: "https://randomuser.me/api/portraits/women/65.jpg", petType: "Adopted a Golden Retriever" },
    { id: 2, name: "Mark & Luna", text: "I was nervous about getting a cat, but they matched me with Luna perfectly. She is exactly the calm companion I was looking for.", image: "https://randomuser.me/api/portraits/men/45.jpg", petType: "Adopted a Tabby Cat" },
    { id: 3, name: "The Johnson Family", text: "We wanted a smaller pet for our apartment. Our new cockatiel, Pip, sings to us every morning. Thank you for completing our family!", image: "https://randomuser.me/api/portraits/women/22.jpg", petType: "Adopted a Cockatiel" }
  ];

  const toggleFavorite = (id) => {
    setFavorites(favorites.includes(id) ? favorites.filter(p => p !== id) : [...favorites, id]);
  };

  const goToAdopt = (pet) => {
    setActivePet(null);
    navigate('/adopt', { state: { pet } });
  };

  return (
    <>
      <section className="hero-container">
        <video autoPlay loop muted playsInline className="hero-video">
          <source src={vid} type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>

        <div className="hero-content text-center">
          <h1 className="hero-title">A Loyal Friend is <span className="hero-title-accent">Just a Hello Away</span></h1>
          <p className="hero-subtitle">Every tail wag starts with a hello. Find the one waiting for you.</p>
          <Link to="/pets" className="btn custom-hero-btn mt-3">Browse Pets</Link>
        </div>
      </section>

      <div className="authentic-stats-section py-5">
        <div className="container">
          <div className="row text-center align-items-center">
            <div className="col-6 col-md-3 stat-item"><div className="stat-value">5,000+</div><div className="stat-name">Pets Adopted</div></div>
            <div className="col-6 col-md-3 stat-item"><div className="stat-value">300+</div><div className="stat-name">Partner Shelters</div></div>
            <div className="col-6 col-md-3 stat-item mt-4 mt-md-0"><div className="stat-value">12k+</div><div className="stat-name">Volunteers</div></div>
            <div className="col-6 col-md-3 stat-item mt-4 mt-md-0 border-0"><div className="stat-value">98%</div><div className="stat-name">Match Success</div></div>
          </div>
        </div>
      </div>

      <section className="featured-friends-section py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <h2 className="section-title mb-1">Featured Friends</h2>
              <p className="text-muted mb-0">These lovable souls are looking for their forever homes.</p>
            </div>
            <Link to="/pets" className="view-all-link">View All Pets <i className="fa-solid fa-arrow-right ms-1"></i></Link>
          </div>

          <div className="row g-4">
            {featuredPets.map((pet) => (
              <div key={pet.id} className="col-12 col-md-6 col-lg-3">
                <div className="friend-card h-100 d-flex flex-column">
                  <div className="image-wrapper">
                    <img src={pet.image} alt={pet.name} className="friend-image" onError={(e) => { e.target.onerror = null; e.target.src = placeholderFor(pet.breed); }} />
                    <button className="heart-btn" onClick={() => toggleFavorite(pet.id)}>
                      <i className={`fa-heart ${favorites.includes(pet.id) ? 'fa-solid text-danger' : 'fa-regular'}`}></i>
                    </button>
                    <div className="image-tags">
                      {pet.isNew && <span className="tag-pill tag-new">NEW</span>}
                    </div>
                  </div>

                  <div className="card-body d-flex flex-column flex-grow-1 p-3">
                    <h3 className="pet-name">{pet.name}</h3>
                    <p className="pet-details text-muted mb-3">{pet.breed} &bull; {pet.age}</p>
                    <div className="traits-container mb-4">
                      {pet.traits.map((trait, i) => <span key={i} className="trait-pill">{trait}</span>)}
                    </div>
                    <button className="btn view-profile-btn mt-auto" onClick={() => setActivePet(pet)}>
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inline Mini Profile Modal */}
      {activePet && (
        <div className="profile-modal-backdrop" onClick={() => setActivePet(null)}>
          <div className="profile-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="profile-modal-close" onClick={() => setActivePet(null)}>
              <i className="fa-solid fa-xmark"></i>
            </button>
            <img src={activePet.image} alt={activePet.name} className="profile-modal-img" onError={(e) => { e.target.onerror = null; e.target.src = placeholderFor(activePet.breed); }} />
            <div className="profile-modal-body">
              <h3>{activePet.name}</h3>
              <p className="profile-modal-meta">{activePet.breed} &bull; {activePet.age}</p>
              <div className="traits-container mb-3">
                {activePet.traits.map((trait, i) => <span key={i} className="trait-pill">{trait}</span>)}
              </div>
              <p className="profile-modal-bio">{activePet.bio}</p>
              {user ? (
                <button className="btn adopt-modal-btn w-100" onClick={() => goToAdopt(activePet)}>
                  Adopt {activePet.name} <i className="fa-solid fa-arrow-right ms-2"></i>
                </button>
              ) : (
                <div className="modal-login-prompt">
                  <i className="fa-solid fa-lock me-2"></i>
                  <span>Please <Link to="/login">login</Link> or <Link to="/signup">sign up</Link> to adopt {activePet.name}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="how-it-works-wrapper py-5">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h4 className="process-subtitle">SIMPLE PROCESS</h4>
            <h2 className="process-title">How It Works</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
              We've made our adoption process as smooth and transparent as possible so you can focus on welcoming your new companion.
            </p>
          </div>

          <div className="row g-4 position-relative">
            <div className="connecting-line d-none d-lg-block"></div>
            {steps.map((step) => (
              <div key={step.id} className="col-12 col-md-6 col-lg-3 text-center step-card-container">
                <div className="step-card p-4 h-100">
                  <div className="step-number">{step.id}</div>
                  <div className="step-icon-wrapper mx-auto mb-4"><i className={`${step.icon} step-icon`}></i></div>
                  <h4 className="step-title mb-3">{step.title}</h4>
                  <p className="step-description text-muted mb-0">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="reviews-section py-5">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="section-title">Happy Tails</h2>
            <p className="text-muted">Hear from families who found their perfect match.</p>
          </div>

          <div className="row g-4 justify-content-center">
            {reviews.map((review) => (
              <div key={review.id} className="col-12 col-md-6 col-lg-4 review-column">
                <div className="review-card h-100 shadow-sm">
                  <i className="fa-solid fa-quote-left background-quote"></i>
                  <div className="review-content relative-content">
                    <p className="review-text">"{review.text}"</p>
                    <div className="reviewer-info mt-4">
                      <img src={review.image} alt={review.name} className="reviewer-img" onError={(e) => { e.target.onerror = null; e.target.src = placeholderFor(review.name); }} />
                      <div className="reviewer-details">
                        <h5 className="reviewer-name mb-0">{review.name}</h5>
                        <small className="reviewer-pet text-muted">{review.petType}</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
