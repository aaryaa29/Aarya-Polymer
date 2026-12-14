import React, { useState } from 'react';
import { X, Download } from 'lucide-react';
import logo from '../assets/aarya-polymer-design.png';
import PhoneInput from './PhoneInput';
import './CheckoutModal.css';

const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

function CheckoutModal({ isOpen, onClose, subtotal, gstAmount, grandTotal, onDownloadInvoice, onConfirm }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const canSubmit = Boolean(name.trim() && phone.trim() && isValidEmail(email));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    onConfirm({ name: name.trim(), phone: phone.trim(), email: email.trim() });
  };

  return (
    <div className="checkout-modal-overlay">
      <div className="checkout-modal-content">
        <button className="checkout-modal-close" onClick={onClose} aria-label="Close checkout">
          <X size={20} />
        </button>
        
        <div className="checkout-modal-header">
          <img src={logo} alt="Aarya Polymer Logo" className="checkout-modal-logo" />
        </div>
        
        <form className="checkout-modal-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name *</label>
            <input 
              className="checkout-modal-input"
              type="text" 
              placeholder="Your Name / Company"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Phone Number *</label>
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
            <label>Email Address *</label>
            <input 
              className="checkout-modal-input"
              type="email" 
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="checkout-modal-footer">
            <div className="checkout-modal-breakdown">
              <div className="checkout-modal-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="checkout-modal-row">
                <span>GST (18%)</span>
                <span>₹{gstAmount.toFixed(2)}</span>
              </div>
              <div className="checkout-modal-total">
                <span>Grand Total:</span>
                <span className="amount">₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-outline checkout-modal-invoice"
              onClick={() => onDownloadInvoice({ name, phone, email })}
            >
              <Download size={16} />
              <span>Download Invoice</span>
            </button>
            <button 
              type="submit" 
              className="btn checkout-modal-submit"
              disabled={!canSubmit}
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
