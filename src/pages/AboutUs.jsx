import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import vid from "../video/hero2.mp4";
import '../Css/AboutUs.css'; 

function AboutUs() {
  const [showStory, setShowStory] = useState(false);
  const stories = [
    {
      id: 1,
      petName: "Max",
      familyName: "The Henderson Family",
      image: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=600&q=80",
      quote: "We came looking for a dog, but Max ended up rescuing us. He is the most gentle soul and perfectly completes our family."
    },
    {
      id: 2,
      petName: "Luna & Artemis",
      familyName: "Sarah J.",
      image: "https://plus.unsplash.com/premium_photo-1675848495392-6b9a3b962df0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0JTIwcGhvdG98ZW58MHx8MHx8fDA%3D",
      quote: "Adopting a bonded pair of cats was the best decision ever. They keep each other entertained, and my apartment feels so full of life now!"
    },
    {
      id: 3,
      petName: "Barnaby",
      familyName: "David & Mark",
      image: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=600&q=80",
      quote: "The team at Pawsitively Yours matched us perfectly. Barnaby is high-energy, which is exactly what we needed for our weekend hiking trips."
    }
  ];
  return (
    <>
    <section className="about-section py-5">
      <div className="container py-4">
        <div className="row align-items-center">
          
          {/* Left Column: Video */}
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="about-image-wrapper">
              
              {/* UPDATED: Replaced image with video */}
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="img-fluid about-image about-video"
              >
                {/* Put your new video in the public/video folder, or import it at the top like you did in Home.jsx */}
                <source src={vid} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              
              <div className="experience-badge">
                <span className="years">10+</span>
                <span className="text">Years of<br/>Love</span>
              </div>
            </div>
          </div>

          {/* Right Column: Text & Content (Stays exactly the same) */}
          <div className="col-lg-6 ps-lg-5">
            <h4 className="about-subtitle">WHO WE ARE</h4>
            <h2 className="about-title mb-4">Connecting Hearts, One Paw at a Time.</h2>
            <p className="about-text text-muted mb-4">
              At Pawsitively Yours, we believe that every animal deserves a second chance at happiness. 
              We partner with local shelters and loving foster homes to rescue, rehabilitate, and rehome 
              pets in need. Our mission is to create lifelong bonds between humans and their new furry family members.
            </p>

            <ul className="about-list list-unstyled mb-4">
              <li className="mb-3 d-flex align-items-start">
                <div className="icon-box me-3">
                  <i className="fa-solid fa-heart"></i>
                </div>
                <div>
                  <h5 className="mb-1">Compassionate Care</h5>
                  <p className="text-muted mb-0 font-sm">Every pet receives top-tier medical care and socialization before adoption.</p>
                </div>
              </li>
              <li className="mb-3 d-flex align-items-start">
                <div className="icon-box me-3">
                  <i className="fa-solid fa-house-chimney"></i>
                </div>
                <div>
                  <h5 className="mb-1">Thorough Vetting</h5>
                  <p className="text-muted mb-0 font-sm">We carefully match pets with families to ensure a perfect, lifelong fit.</p>
                </div>
              </li>
            </ul>

            <button className="btn custom-about-btn" onClick={() => setShowStory(true)}>
              Read Our Full Story
            </button>
          </div>

        </div>
      </div>
    </section>

    <div className="success-stories-section py-5">
      <div className="container py-4">
        
        {/* Section Header */}
        <div className="text-center mb-5">
          <h4 className="success-subtitle">HAPPY TAILS</h4>
          <h2 className="success-title">Heartwarming Success Stories</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            Don't just take our word for it. Read about the lives that have been changed forever through adoption.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="row g-4">
          {stories.map((story) => (
            <div key={story.id} className="col-12 col-md-4">
              <div className="story-card h-100">
                
                {/* Top Image */}
                <div className="story-image-wrapper">
                  <img src={story.image} alt={`${story.petName} with family`} className="story-image" />
                  <div className="quote-badge">
                    <i className="fa-solid fa-quote-left"></i>
                  </div>
                </div>

                {/* Card Content */}
                <div className="story-content text-center p-4">
                  <p className="story-quote mb-4">
                    "{story.quote}"
                  </p>
                  <hr className="story-divider mx-auto" />
                  <h4 className="story-pet-name mt-3">{story.petName}</h4>
                  <span className="story-family text-muted">Adopted by {story.familyName}</span>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>

    {/* --- ADOPTION JOURNEY SECTION --- */}
<div className="adoption-journey-section py-5">
  <div className="container py-4">
    <div className="text-center mb-5">
      <h2 className="section-heading">How It Works</h2>
      <p className="section-subheading">Your journey to finding a new best friend.</p>
    </div>

    <div className="row text-center">
      {/* Step 1 */}
      <div className="col-md-4 journey-step">
        <div className="step-number">1</div>
        <h4 className="step-title">Find Your Match</h4>
        <p className="step-text">Browse our available pets online. Read their bios and find the one that fits your lifestyle perfectly.</p>
      </div>

      {/* Step 2 */}
      <div className="col-md-4 journey-step">
        <div className="step-number">2</div>
        <h4 className="step-title">Meet & Greet</h4>
        <p className="step-text">Submit a quick application and schedule a time to come in, play, and see if there’s a spark.</p>
      </div>

      {/* Step 3 */}
      <div className="col-md-4 journey-step border-0">
        <div className="step-number">3</div>
        <h4 className="step-title">Welcome Home</h4>
        <p className="step-text">Complete the final paperwork, get your starter kit, and take your new family member home!</p>
      </div>
    </div>
  </div>
</div>

{/* --- MEET THE TEAM SECTION --- */}
<div className="team-section py-5">
  <div className="container py-4">
    <div className="text-center mb-5">
      <h2 className="section-heading">Meet The Team</h2>
      <p className="section-subheading">The humans (and birds) behind the mission.</p>
    </div>

    <div className="row justify-content-center text-center">
      {/* Team Member 1 */}
      <div className="col-md-4 col-sm-6 mb-4">
        <div className="team-member-card">
          <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" alt="Sarah" className="team-img" />
          <h5 className="team-name">Sarah Jenkins</h5>
          <p className="team-role">Founder & Director</p>
        </div>
      </div>

      {/* Team Member 2 */}
      <div className="col-md-4 col-sm-6 mb-4">
        <div className="team-member-card">
          <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80" alt="David" className="team-img" />
          <h5 className="team-name">David Chen</h5>
          <p className="team-role">Adoption Coordinator</p>
        </div>
      </div>

      {/* Team Member 3 (The Mascot) */}
      <div className="col-md-4 col-sm-6 mb-4">
        <div className="team-member-card">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY2kt0sRVNO5jXN_tDaWIVEYTa1n0NVxj7kKWYwglQxg&s=80" alt="Pip the Cockatiel" className="team-img" />
          <h5 className="team-name">Pip</h5>
          <p className="team-role">Chief Chirping Officer</p>
          <p className="team-description text-muted small">Usually found sleeping in the office window rather than sitting at a desk.</p>
        </div>
      </div>
    </div>
  </div>
</div>
    {showStory && (
      <div className="profile-modal-backdrop" onClick={() => setShowStory(false)}>
        <div className="story-modal-card" onClick={(e) => e.stopPropagation()}>
          <button className="profile-modal-close" onClick={() => setShowStory(false)}>
            <i className="fa-solid fa-xmark"></i>
          </button>
          <h2 className="story-modal-title">Our Full Story</h2>
          <p>
            Pawsitively Yours began with one rescued stray and a simple idea: every animal deserves a real
            chance at a loving home. What started as a small foster network out of a single garage has grown
            into a community of over 300 partner shelters, connecting thousands of pets with families who
            were waiting for them all along.
          </p>
          <p>
            We don't just hand over a leash and say goodbye. Every adoption comes with vet checks, a home-fit
            review, and ongoing support — because the moment of adoption is just the beginning of the story,
            not the end of it.
          </p>
          <p>
            Ten years, 5,000+ happy tails, and counting — we're just getting started. Thank you for being
            part of this journey with us.
          </p>
        </div>
      </div>
    )}
    </>
  );
}

export default AboutUs;