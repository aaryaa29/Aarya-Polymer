import React, { useState } from 'react';
import { Send } from 'lucide-react';
import PhoneInput from './PhoneInput';
import { saveOrderEnquiry } from '../lib/supabase';
import './BulkOrder.css';

const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

function BulkOrder() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [requestText, setRequestText] = useState('');

  const canSubmit = Boolean(
    requestText.trim() && name.trim() && phone.trim() && isValidEmail(email)
  );

  const handleSendRequest = (e) => {
    e.preventDefault();
    if (!canSubmit) return;

    saveOrderEnquiry({
      type: 'Bulk Order',
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      details: requestText.trim(),
    });

    // Format text for WhatsApp
    const orderText = `*Bulk Order / Custom Request*\n\n*Name:* ${name.trim()}\n*Phone:* ${phone.trim()}\n*Email:* ${email.trim()}\n\n*Request:*\n${requestText.trim()}`;
    const encodedText = encodeURIComponent(orderText);

    // WhatsApp number
    const waNumber = "918177906464";
    const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;

    window.open(waUrl, "_blank");
    setRequestText('');
    setName('');
    setPhone('');
    setEmail('');
  };

  return (
    <section id="bulk-order" className="section-bulk-order">
      <div className="container">
        <div className="bulk-order-card">
          <h2 className="bulk-order-title">Bulk Orders &amp; Custom Enquiries</h2>
          <p className="bulk-order-subtitle">
            Share your required products and quantities, and we will send factory pricing on WhatsApp.
          </p>
          
          <form className="bulk-order-form" onSubmit={handleSendRequest} noValidate>
            <div className="bulk-order-contact-fields">
              <input 
                type="text" 
                className="bulk-order-input contact-input" 
                placeholder="Your Name / Company *" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <PhoneInput
                className="bulk-order-input contact-input"
                value={phone}
                onChange={setPhone}
                placeholder="Phone Number *"
                required
                ariaLabel="Phone Number"
              />
              <input 
                type="email" 
                className="bulk-order-input contact-input" 
                placeholder="Email Address *" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <textarea
              className="bulk-order-input"
              placeholder="Describe your requirement (e.g., 50 cans of Silicon Mould Release Spray 500 ml)..."
              value={requestText}
              onChange={(e) => setRequestText(e.target.value)}
              rows={4}
              required
            ></textarea>
            
            <button 
              type="submit"
              className="btn btn-primary bulk-order-btn" 
              disabled={!canSubmit}
            >
              <Send size={17} />
              <span>Send Request on WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default BulkOrder;
