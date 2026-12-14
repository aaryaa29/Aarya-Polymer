import React from 'react';
import { Cog, PackageCheck, ShieldCheck, Truck, ArrowRight } from 'lucide-react';
import './Hero.css';

function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-main">
          <p className="hero-company-tag">Since 2017</p>
          <h1 className="hero-heading">
            Industrial Aerosol Sprays &amp; Lubricants
          </h1>
          <p className="hero-lead">
            Manufactured by <strong>Aarya Polymer</strong> - mould release sprays, rust looseners, electrical contact cleaners, and corrosion protectors for workshops and production units.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary hero-btn"
              onClick={() => scrollToSection('products')}
            >
              <span>View Products</span>
              <ArrowRight size={17} className="hero-arrow-icon" />
            </button>
            <button
              type="button"
              className="btn hero-btn-secondary"
              onClick={() => scrollToSection('bulk-order')}
            >
              Request Bulk Quote
            </button>
          </div>
        </div>

        <div className="hero-highlights">
          <div className="highlight-card">
            <div className="highlight-icon">
              <Cog size={20} />
            </div>
            <div>
              <h3>Direct Manufacturer</h3>
              <p>In-house manufacturing in Ahilyanagar since 2017.</p>
            </div>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <PackageCheck size={20} />
            </div>
            <div>
              <h3>100 ml &amp; 500 ml Cans</h3>
              <p>Available in trial and standard industrial pack sizes.</p>
            </div>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h3>Consistent Formulations</h3>
              <p>Reliable spray coverage and mould protection.</p>
            </div>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <Truck size={20} />
            </div>
            <div>
              <h3>Bulk &amp; GST Billing</h3>
              <p>Direct WhatsApp ordering with GST invoices.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
