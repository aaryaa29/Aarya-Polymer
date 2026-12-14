import React, { useState } from 'react';
import { X } from 'lucide-react';
import logo from '../assets/aarya-polymer-design.png';
import PhoneInput from './PhoneInput';
import './CheckoutModal.css';

function CheckoutModal({ isOpen, onClose, cartTotal, onConfirm }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onConfirm({ name, phone, email });
  };

  return (
    <div className="checkout-modal-overlay">
      <div className="checkout-modal-content">
        <button className="checkout-modal-close" onClick={onClose}>
          <X size={20} />
        </button>
        
        <div className="checkout-modal-header">
          <img src={logo} alt="Aarya Polymer Logo" className="checkout-modal-logo" />
        </div>
        
        <form className="checkout-modal-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              className="checkout-modal-input"
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Phone Number</label>
            <PhoneInput
              className="checkout-modal-input"
              value={phone}
              onChange={setPhone}
              placeholder="Phone Number"
              required
              ariaLabel="Phone Number"
            />
          </div>
          
          <div className="form-group">
            <label>Email (Optional)</label>
            <input 
              className="checkout-modal-input"
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div className="checkout-modal-footer">
            <div className="checkout-modal-total">
              <span>Total Amount:</span>
              <span className="amount">₹{cartTotal.toFixed(2)}</span>
            </div>
            <button 
              type="submit" 
              className="btn checkout-modal-submit"
              disabled={!name.trim() || !phone.trim()}
            >
              Order via WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CheckoutModal;
