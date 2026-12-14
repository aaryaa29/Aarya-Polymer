import React, { useState } from 'react';
import { Send } from 'lucide-react';
import PhoneInput from './PhoneInput';
import './BulkOrder.css';

function BulkOrder() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [requestText, setRequestText] = useState('');

  const handleSendRequest = () => {
    if (!requestText.trim() || !name.trim() || !phone.trim()) return;

    // Send to Google Sheets
    const scriptUrl = "https://script.google.com/macros/s/AKfycbydusWFR2VJNSPmbR-pcyhfAMHa8FCT4nffC-QC3NW1RauvtBrJLUz7EwwBZ6IB3wLFCA/exec";
    
    try {
      fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify({
          type: 'Bulk Order',
          name: name,
          phone: phone,
          email: email,
          details: requestText
        })
      });
    } catch (e) {
      console.error("Failed to send to Google Sheets", e);
    }

    // Format text for WhatsApp
    const orderText = `*Bulk Order / Custom Request*\n\n*Name:* ${name}\n*Phone:* ${phone}\n${email ? `*Email:* ${email}\n\n` : '\n'}*Request:*\n${requestText}`;
    const encodedText = encodeURIComponent(orderText);
    
    // WhatsApp number
    const waNumber = "918177906464"; 
    const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;
    
    window.open(waUrl, "_blank");
    setRequestText(''); // Clear after sending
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
          
          <div className="bulk-order-form">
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
                placeholder="Email Address (Optional)" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
              className="btn btn-primary bulk-order-btn" 
              onClick={handleSendRequest}
              disabled={!requestText.trim() || !name.trim() || !phone.trim()}
            >
              <Send size={17} />
              <span>Send Request on WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BulkOrder;
