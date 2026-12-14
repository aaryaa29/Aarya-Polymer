import React from 'react';
import { MessageCircle } from 'lucide-react';
import './About.css';

function About() {
  const handleWhatsApp = () => {
    const waNumber = "918177906464"; 
    const encodedText = encodeURIComponent("Hi, I would like to know more about Aarya Polymer!");
    const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;
    window.open(waUrl, "_blank");
  };

  return (
    <main className="about-page main-content">
      <div className="about-banner">
        <div className="container">
          <h1>About Aarya Polymer</h1>
          <p className="about-banner-sub">
            Manufacturer of industrial aerosol cleaners, mould release sprays, anti-spatter agents, and lubricants in M.I.D.C. Ahilyanagar, Maharashtra since 2017.
          </p>
        </div>
      </div>

      <div className="container about-body">
        <div className="about-content">
          <div className="about-text-section">
            <h2>Our Company</h2>
            <p>
              Incepted in the year 2017, <strong>Aarya Polymer</strong> is a dedicated manufacturer offering a reliable range of Aerosol Cleaners, Anti Spatter Spray, Silicone Spray, and industrial lubricants. Operating as a proprietorship under the leadership of CEO Abhay Thengane, our team focuses on consistent formulation quality, practical packaging, and responsive customer service.
            </p>
            
            <h3 className="why-us-heading">Why Partner With Us?</h3>
            <ul className="why-us-list">
              <li>High-Performance Formulations</li>
              <li>Trusted By Industry Professionals</li>
              <li>Eco-Conscious &amp; Safe</li>
              <li>Convenient &amp; Efficient</li>
            </ul>
          </div>

          <div className="about-action-section">
            <h3>Get in Touch Directly</h3>
            <p>Have specific questions about bulk pricing, MSDS details, or product selection? Message us directly on WhatsApp.</p>
            <button className="btn-whatsapp" onClick={handleWhatsApp}>
              <MessageCircle size={20} />
              <span>Chat on WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default About;
