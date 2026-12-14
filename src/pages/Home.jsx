import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import BulkOrder from '../components/BulkOrder';
import { products } from '../data/products';
import { Phone, Mail, MapPin } from 'lucide-react';

function Home({ addToCart }) {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <main className="main-content">
        <section id="products" className="section-products container">
          <div className="section-header">
            <h2>Our Products</h2>
            <div className="section-rule"></div>
            <p className="section-subtitle">
              Select a pack size (100 ml or 500 ml) and add items to your enquiry cart.
            </p>
          </div>
          
          <div className="products-grid">
            {products.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart} 
              />
            ))}
          </div>
        </section>

        <BulkOrder />

        <section id="contact" className="section-contact container">
          <div className="section-header">
            <h2>Contact Us</h2>
            <div className="section-rule"></div>
          </div>

          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon-box">
                <MapPin className="contact-icon" size={20} />
              </div>
              <div>
                <h4>Manufacturing Unit</h4>
                <p>PLOT NO. 62, SR. NO. 290/B, BEHIND R.S. ENGINEERING, M.I.D.C. AHILYANAGAR - 414111, Maharashtra</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon-box">
                <Phone className="contact-icon" size={20} />
              </div>
              <div>
                <h4>Phone &amp; WhatsApp</h4>
                <p>+91 8177906464<br/>+91 8237583641</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon-box">
                <Mail className="contact-icon" size={20} />
              </div>
              <div>
                <h4>Email</h4>
                <p>aaryanpolymer11@gmail.com</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
