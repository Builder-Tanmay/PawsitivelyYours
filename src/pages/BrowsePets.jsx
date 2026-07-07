import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../Css/BrowsePets.css';

const rawPets = [
  { id: 1, name: "Buddy", species: "Dog", breed: "Golden Retriever", age: "3 Years", gender: "Male", traits: ["Friendly", "Active", "Loyal"], bio: "Buddy greets everyone like a long-lost friend. He loves fetch, long walks, and curling up by your feet after playtime." , image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&h=600&q=80" },
  { id: 2, name: "Mittens", species: "Cat", breed: "Domestic Shorthair", age: "2 Years", gender: "Female", traits: ["Cuddly", "Indoor", "Calm"], bio: "Mittens is a gentle lap cat who purrs the moment you sit down — perfect for quiet, cozy evenings at home." , image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=600&h=600&q=80" },
  { id: 3, name: "Charlie", species: "Dog", breed: "Beagle Mix", age: "1 Year", gender: "Male", traits: ["Curious", "High Energy", "Smart"], bio: "Charlie is a sniffing machine with endless curiosity. He thrives with daily walks and puzzle toys." , image: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&w=600&h=600&q=80" },
  { id: 4, name: "Cleo", species: "Cat", breed: "Siamese", age: "4 Years", gender: "Female", traits: ["Vocal", "Affectionate", "Gentle"], bio: "Cleo loves a good conversation — she'll chat with you all day and curl up beside you at night." , image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&h=600&q=80" },
  { id: 5, name: "Sunny", species: "Bird", breed: "Cockatiel", age: "2 Years", gender: "Male", traits: ["Whistler", "Social", "Friendly"], bio: "Sunny whistles along to music and loves perching on your shoulder while you work." , image: "https://images.unsplash.com/photo-1517101724602-c257fe568157?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q29ja2F0aWVsfGVufDB8fDB8fHww" },
  { id: 6, name: "Thumper", species: "Rabbit", breed: "Holland Lop", age: "1 Year", gender: "Male", traits: ["Gentle", "Shy", "Soft"], bio: "Thumper is a soft-spoken bunny who loves quiet corners and fresh veggies." , image: "https://images.unsplash.com/photo-1650290145779-e05602773fc7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8SG9sbGFuZCUyMExvcHxlbnwwfHwwfHx8MA%3D%3D" },
  { id: 7, name: "Bella", species: "Dog", breed: "French Bulldog", age: "5 Years", gender: "Female", traits: ["Chill", "Loyal", "Apartment Friendly"], bio: "Bella is the ultimate couch companion — low energy, big love, perfect for apartment living." , image: "https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=600&h=600&q=80" },
  { id: 8, name: "Leo", species: "Cat", breed: "Maine Coon", age: "3 Years", gender: "Male", traits: ["Fluffy", "Gentle Giant", "Playful"], bio: "Leo is a gentle giant with a fluffy coat and a playful heart — great with kids and other pets." , image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&h=600&q=80" },
  { id: 9, name: "Kiwi", species: "Bird", breed: "Parakeet", age: "6 Months", gender: "Female", traits: ["Chatterbox", "Colorful", "Active"], bio: "Kiwi is a tiny bundle of energy who loves to chirp and explore her surroundings." , image: "https://images.unsplash.com/photo-1540979129101-fef4ab23dbd6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UGFyYWtlZXR8ZW58MHx8MHx8fDA%3D" },
  { id: 10, name: "Daisy", species: "Dog", breed: "Poodle Mix", age: "2 Years", gender: "Female", traits: ["Smart", "Hypoallergenic", "Trainable"], bio: "Daisy is whip-smart and easy to train — a great match for first-time dog owners." , image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=600&h=600&q=80" },
  { id: 11, name: "Shadow", species: "Cat", breed: "Black Domestic", age: "1 Year", gender: "Male", traits: ["Playful", "Sleek", "Curious"], bio: "Shadow loves chasing toys and exploring every nook of the house with quiet curiosity." , image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=600&h=600&q=80" },
  { id: 12, name: "Barnaby", species: "Dog", breed: "Basset Hound", age: "4 Years", gender: "Male", traits: ["Lazy", "Foodie", "Snuggler"], bio: "Barnaby's favorite hobbies are napping, snacking, and snuggling — in that order." , image: "https://images.unsplash.com/photo-1543071220-6ee5bf71a54e?auto=format&fit=crop&w=600&h=600&q=80" },
  { id: 13, name: "Luna", species: "Cat", breed: "Persian", age: "6 Years", gender: "Female", traits: ["Relaxed", "Needs Grooming", "Quiet"], bio: "Luna is a serene companion who enjoys sunny windowsills and gentle grooming sessions." , image: "https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?auto=format&fit=crop&w=600&h=600&q=80" },
  { id: 14, name: "Peanut", species: "Small Pet", breed: "Guinea Pig", age: "1 Year", gender: "Female", traits: ["Squeaky", "Social", "Loves Veggies"], bio: "Peanut squeaks with joy at snack time and loves company — best kept with a friend." , image: "https://images.unsplash.com/photo-1533152162573-93ad94eb20f6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 15, name: "Max", species: "Dog", breed: "Siberian Husky", age: "3 Years", gender: "Male", traits: ["Energetic", "Vocal", "Athletic"], bio: "Max needs an active family who can match his energy on runs, hikes, and adventures." , image: "https://images.unsplash.com/photo-1489924034176-2e678c29d4c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U2liZXJpYW4lMjBIdXNreXxlbnwwfHwwfHx8MA%3D%3D" },
  { id: 16, name: "Chloe", species: "Cat", breed: "Orange Tabby", age: "2 Years", gender: "Female", traits: ["Hunter", "Independent", "Sassy"], bio: "Chloe has a hunter's instinct and an independent streak, but warms up fast to her favorite humans." , image: "https://images.unsplash.com/photo-1629908579970-aaffeb2a3659?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fE9yYW5nZSUyMFRhYmJ5fGVufDB8fDB8fHww" },
  { id: 17, name: "Sky", species: "Bird", breed: "Blue Macaw", age: "10 Years", gender: "Male", traits: ["Intelligent", "Loud", "Long Lifespan"], bio: "Sky is sharp, social, and bonds deeply with his people — a true long-term companion." , image: "https://images.unsplash.com/photo-1618102292821-ad0f30bb52a6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Ymx1ZSUyMG1hY2F3fGVufDB8fDB8fHww" },
  { id: 18, name: "Oreo", species: "Rabbit", breed: "Dutch Rabbit", age: "2 Years", gender: "Female", traits: ["Curious", "Fast", "Indoor Only"], bio: "Oreo loves to hop around and explore — best suited to a safe, bunny-proofed indoor space." , image: "https://images.unsplash.com/photo-1535241749838-299277b6305f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RHV0Y2glMjBSYWJiaXR8ZW58MHx8MHx8fDA%3D" },
  { id: 19, name: "Ruby", species: "Dog", breed: "Dachshund", age: "1 Year", gender: "Female", traits: ["Stubborn", "Loving", "Burrower"], bio: "Ruby loves to burrow under blankets and follow you from room to room with total devotion." , image: "https://plus.unsplash.com/premium_photo-1664299531182-c43d0d91e25d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RGFjaHNodW5kfGVufDB8fDB8fHww" },
  { id: 20, name: "Nibbles", species: "Small Pet", breed: "Syrian Hamster", age: "6 Months", gender: "Male", traits: ["Night Owl", "Active", "Solitary"], bio: "Nibbles is most active at night, busily running his wheel and stuffing his cheeks with treats." , image: "https://images.unsplash.com/photo-1584553421349-3557471bed79?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8U3lyaWFuJTIwSGFtc3RlcnxlbnwwfHwwfHx8MA%3D%3D" },
];

const allPetsData = rawPets;

// If a photo fails to load, fall back to a clean themed placeholder
// labeled with that exact pet's breed — never swaps to an unrelated animal.
const placeholderFor = (breed) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'>
    <rect width='100%' height='100%' fill='#e8f3ef'/>
    <text x='50%' y='46%' font-family='sans-serif' font-size='90' text-anchor='middle' fill='#006064'>🐾</text>
    <text x='50%' y='62%' font-family='sans-serif' font-size='32' text-anchor='middle' fill='#006064'>${breed}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

function BrowsePets() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState('All');
  const [activePet, setActivePet] = useState(null);

  const filteredPets = activeFilter === 'All'
    ? allPetsData
    : allPetsData.filter((pet) => pet.species === activeFilter);

  const goToAdopt = (pet) => {
    setActivePet(null);
    if (!user) {
      navigate('/login', { state: { from: { pathname: '/adopt' } } });
      return;
    }
    navigate('/adopt', { state: { pet } });
  };

  return (
    <div className="browse-pets-page pb-5">

      {/* Page Header */}
      <div className="browse-header text-center py-5">
        <div className="container">
          <p className="browse-eyebrow"><i className="fa-solid fa-paw me-2"></i>Pawsitively Yours</p>
          <h1 className="browse-title">Find Your Perfect Companion</h1>
          <p className="browse-subtitle text-muted mx-auto">
            Whether you're looking for a hiking buddy, a lap warmer, or a feathered friend, your new family member is waiting.
          </p>

          <div className="browse-info-strip">
            <div className="info-strip-item"><i className="fa-solid fa-shield-heart"></i><span>Vet-Checked &amp; Vaccinated</span></div>
            <div className="info-strip-item"><i className="fa-solid fa-clipboard-check"></i><span>Home-Check Support</span></div>
            <div className="info-strip-item"><i className="fa-solid fa-handshake-angle"></i><span>300+ Partner Shelters</span></div>
            <div className="info-strip-item"><i className="fa-solid fa-heart"></i><span>5,000+ Happy Adoptions</span></div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="filter-container d-flex justify-content-center flex-wrap mb-5 gap-2">
          {['All', 'Dog', 'Cat', 'Bird', 'Rabbit', 'Small Pet'].map((category) => (
            <button
              key={category}
              className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
              onClick={() => setActiveFilter(category)}
            >
              {category === 'All' ? 'View All' : `${category}s`}
            </button>
          ))}
        </div>

        <div className="row g-4">
          {filteredPets.length > 0 ? (
            filteredPets.map((pet) => (
              <div key={pet.id} className="col-12 col-sm-6 col-lg-3">
                <div className="browse-card h-100">
                  <div className="browse-image-wrapper">
                    <img src={pet.image} alt={pet.name} className="browse-image" onError={(e) => { e.target.onerror = null; e.target.src = placeholderFor(pet.breed); }} />
                    <div className="gender-badge">
                      <i className={`fa-solid ${pet.gender === 'Male' ? 'fa-mars text-primary' : 'fa-venus text-danger'}`}></i>
                    </div>
                  </div>

                  <div className="browse-card-body p-3 text-center">
                    <h3 className="browse-pet-name">{pet.name}</h3>
                    <p className="browse-pet-breed text-muted mb-2">{pet.breed}</p>
                    <div className="d-flex justify-content-center gap-2 mb-3">
                      <span className="info-pill"><i className="fa-regular fa-clock me-1"></i>{pet.age}</span>
                    </div>
                    <div className="traits-row mb-3">
                      {pet.traits.map((trait, index) => (
                        <span key={index} className="trait-tag">{trait}</span>
                      ))}
                    </div>
                    <button className="btn w-100 meet-btn" onClick={() => setActivePet(pet)}>View Profile</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-muted w-100 py-5">
              <h4>No pets found in this category right now!</h4>
            </div>
          )}
        </div>
      </div>

      {/* Inline Mini Bio Profile */}
      {activePet && (
        <div className="profile-modal-backdrop" onClick={() => setActivePet(null)}>
          <div className="profile-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="profile-modal-close" onClick={() => setActivePet(null)}>
              <i className="fa-solid fa-xmark"></i>
            </button>
            <img src={activePet.image} alt={activePet.name} className="profile-modal-img" onError={(e) => { e.target.onerror = null; e.target.src = placeholderFor(activePet.breed); }} />
            <div className="profile-modal-body">
              <h3>{activePet.name}</h3>
              <p className="profile-modal-meta">{activePet.breed} &bull; {activePet.age} &bull; {activePet.gender}</p>
              <div className="traits-row mb-3">
                {activePet.traits.map((trait, i) => <span key={i} className="trait-tag">{trait}</span>)}
              </div>
              <p className="profile-modal-bio">{activePet.bio}</p>
              {user ? (
                <button className="btn adopt-modal-btn w-100" onClick={() => goToAdopt(activePet)}>
                  Adopt {activePet.name} <i className="fa-solid fa-arrow-right ms-2"></i>
                </button>
              ) : (
                <div className="modal-login-prompt">
                  <i className="fa-solid fa-lock me-2"></i>
                  <span>Please <Link to="/login" state={{ from: { pathname: '/adopt' } }}>login</Link> or <Link to="/signup">sign up</Link> to adopt {activePet.name}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BrowsePets;
