import React, { useState, useRef, useEffect } from 'react';
import { ShoppingCart, X, Phone, Menu, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AP_LOGO_DATA_URI } from '../assets/apLogoData';
import './Navbar.css';

const TICKER_CHECKPOINTS = [
  'M.I.D.C. Ahilyanagar, Maharashtra',
  'GSTIN: 27ACPPT2659H2ZX',
  'Sales & Enquiries: +91 8237583641',
  'Email: aaryanpolymer11@gmail.com',
  'Direct Manufacturer Since 2017',
  '100 ml & 500 ml Industrial Packs',
  'Bulk & Custom Orders Available',
];

function Navbar({ cartCount, onCartClick }) {
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const tickerRef = useRef(null);
  const isPausedRef = useRef(false);
  const resumeTimerRef = useRef(null);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    const el = tickerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animId;
    let exactScroll = el.scrollLeft;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      if (!isPausedRef.current && el) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          exactScroll += (dt * 0.042); // ~42px/sec smooth ticker speed
          if (exactScroll >= halfWidth) {
            exactScroll -= halfWidth;
          }
          el.scrollLeft = exactScroll;
        }
      } else if (el) {
        exactScroll = el.scrollLeft;
      }

      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(animId);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const pauseTicker = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    isPausedRef.current = true;
  };

  const resumeTicker = (delay = 0) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    if (delay > 0) {
      resumeTimerRef.current = setTimeout(() => {
        isPausedRef.current = false;
      }, delay);
    } else {
      isPausedRef.current = false;
    }
  };

  return (
    <>
      <div
        ref={tickerRef}
        className="top-utility-bar"
        aria-label="Company highlights"
        onMouseEnter={pauseTicker}
        onMouseLeave={() => resumeTicker(0)}
        onTouchStart={pauseTicker}
        onTouchEnd={() => resumeTicker(1500)}
      >
        <div className="ticker-track">
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              className="ticker-group"
              aria-hidden={copyIndex === 1}
            >
              {TICKER_CHECKPOINTS.map((item) => (
                <span key={`${copyIndex}-${item}`} className="ticker-item">
                  <CheckCircle2 size={14} className="ticker-check-icon" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <nav className="navbar">
        <div className="container navbar-content">
          <div className="navbar-logo">
            <Link to="/" onClick={closeMobileMenu} className="brand-lockup">
              <img
                src={AP_LOGO_DATA_URI}
                alt="Aarya Polymer Logo"
                className="logo-emblem"
                width="90"
                height="52"
                loading="eager"
                decoding="sync"
              />
            </Link>
          </div>
          
          <div className={`navbar-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <Link to="/" onClick={closeMobileMenu}>Home</Link>
            <Link to="/about" onClick={closeMobileMenu}>About Us</Link>
            <Link to="/#products" onClick={closeMobileMenu}>Products</Link>
            <Link to="/#bulk-order" onClick={closeMobileMenu}>Bulk Order</Link>
            <Link to="/#contact" onClick={closeMobileMenu}>Contact</Link>
          </div>
          
          <div className="navbar-actions">
            <button 
              className="btn-call"
              onClick={() => setIsPhoneModalOpen(true)}
            >
              <Phone size={16} />
              <span>Call Us</span>
            </button>
            <button
              className="btn-icon cart-btn"
              onClick={onCartClick}
              aria-label="Open cart"
            >
              <ShoppingCart size={22} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            <button
              className="btn-icon mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(prev => !prev)}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {isPhoneModalOpen && (
        <div className="phone-modal-overlay" onClick={() => setIsPhoneModalOpen(false)}>
          <div className="phone-modal-content" onClick={e => e.stopPropagation()}>
            <button className="phone-modal-close" onClick={() => setIsPhoneModalOpen(false)} aria-label="Close call dialog">
              <X size={22} />
            </button>
            <div className="phone-modal-badge">Direct Sales Desk</div>
            <h2>Speak With Our Team</h2>
            <p className="phone-modal-number">+91 8237583641</p>
            <p className="phone-modal-alt">Alternate: +91 8177906464</p>
            <p className="phone-modal-text">Call us for product guidance, bulk rates, or dispatch timelines.</p>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
