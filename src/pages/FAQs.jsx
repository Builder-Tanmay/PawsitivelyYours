import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../Css/FAQs.css'

function FAQ() {
  const [searchTerm, setSearchTerm] = useState("");

  const faqList = [
    { q: "What medical care do pets receive?", a: "Every pet is fully vetted: vaccinations, spay/neuter, microchipping, and a wellness exam." },
    { q: "Do I need a fenced yard?", a: "Not always. We review each case based on the pet's energy level and your lifestyle." },
    { q: "Do pets come with supplies?", a: "Yes, you get a transition starter kit with food, records, and a familiar toy." },
    { q: "What if the adoption doesn't work out?", a: "We have a lifetime return policy—the pet always has a home with us." },
    { q: "What kind of pets do you rescue?", a: "Cats, dogs, and small companions like cockatiels and rabbits." },
    { q: "How long is the adjustment period?", a: "We follow the 3-3-3 rule: 3 days to decompress, 3 weeks to routine, 3 months to feel at home." }
  ];

  // Simple filter logic
  const filteredFaqs = faqList.filter(item => 
    item.q.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="faq-container">
      <div className="faq-header">
        <h1>Frequently Asked Questions</h1>
        <p>Your guide to a successful adoption process.</p>
        
        {/* Search Bar */}
        <input 
          type="text" 
          placeholder="Search for answers..." 
          className="faq-search"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="faq-grid">
        {filteredFaqs.map((item, index) => (
          <div className="faq-card" key={index}>
            <div className="faq-icon">?</div>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </div>

      {/* Added Contact Box */}
      <div className="faq-contact-box">
        <h3>Still have questions?</h3>
        <p>We're here to help! Reach out to us anytime.</p>
        <Link to="/contact" className="contact-btn">Contact Our Team</Link>
      </div>
    </div>
  );
}

export default FAQ;