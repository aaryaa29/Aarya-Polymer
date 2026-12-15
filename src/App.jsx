import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import FloatingActions from './components/FloatingActions';
import Home from './pages/Home';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    const cartKey = product.size ? `${product.id}-${product.size}` : `${product.id}`;
    setCart(prev => {
      const existing = prev.find(item => item.cartKey === cartKey);
      if (existing) {
        return prev.map(item => 
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, cartKey, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (cartKey, change) => {
    setCart(prev => prev.map(item => {
      if (item.cartKey === cartKey) {
        const newQuantity = Math.max(0, item.quantity + change);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const setItemQuantity = (cartKey, quantity) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.cartKey !== cartKey));
      return;
    }
    setCart(prev => prev.map(item => (
      item.cartKey === cartKey ? { ...item, quantity } : item
    )));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.newPrice * item.quantity), 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <Router>
      <div className="app">
        <Navbar cartCount={getCartCount()} onCartClick={() => setIsCartOpen(true)} />
        
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        </Routes>

        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <p>&copy; {new Date().getFullYear()} Aarya Polymer. All rights reserved.</p>
              <div className="footer-links">
                <Link to="/about">About Us</Link>
                <Link to="/privacy-policy">Privacy Policy</Link>
                <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
              </div>
              <p className="gstin">GSTIN: 27ACPPT2659H2ZX</p>
            </div>
          </div>
        </footer>

        <Cart 
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cart}
          updateQuantity={updateQuantity}
          setItemQuantity={setItemQuantity}
          cartTotal={getCartTotal()}
        />

        <FloatingActions />
      </div>
    </Router>
  );
}

export default App;
