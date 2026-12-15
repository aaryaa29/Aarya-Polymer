import React, { useState, useEffect } from 'react';
import { X, Download, CheckCircle2 } from 'lucide-react';
import { AP_LOGO_DATA_URI } from '../assets/apLogoData';
import PhoneInput from './PhoneInput';
import './CheckoutModal.css';

const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

function CheckoutModal({
  isOpen,
  onClose,
  onDone,
  subtotal,
  gstAmount,
  grandTotal,
  onDownloadQuotation,
  onConfirm,
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsSubmitted(false);
      setIsSubmitting(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const canSubmit = Boolean(name.trim() && phone.trim() && isValidEmail(email));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await onConfirm({ name: name.trim(), phone: phone.trim(), email: email.trim() });
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="checkout-modal-overlay">
      <div className="checkout-modal-content">
        <button
          className="checkout-modal-close"
          onClick={isSubmitted ? onDone : onClose}
          aria-label="Close checkout"
        >
          <X size={20} />
        </button>

        <div className="checkout-modal-header">
          <img src={AP_LOGO_DATA_URI} alt="Aarya Polymer Logo" className="checkout-modal-emblem" />
        </div>

        {isSubmitted ? (
          <div className="checkout-submitted">
            <div className="checkout-submitted-icon">
              <CheckCircle2 size={32} />
            </div>
            <h3>Order Enquiry Sent</h3>
            <p>
              Your itemized Price Quotation has been opened in WhatsApp. You can also download the unpaid Price Quotation PDF below; the official GST Tax Invoice will be issued after payment confirmation.
            </p>
            <div className="checkout-modal-footer">
              <button
                type="button"
                className="btn btn-outline checkout-modal-invoice"
                onClick={() => onDownloadQuotation({ name, phone, email })}
              >
                <Download size={16} />
                <span>Download Price Quotation (Unpaid)</span>
              </button>
              <button
                type="button"
                className="btn checkout-modal-submit"
                onClick={onDone}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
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

              {canSubmit ? (
                <button
                  type="button"
                  className="btn btn-outline checkout-modal-invoice"
                  onClick={() => onDownloadQuotation({ name, phone, email })}
                >
                  <Download size={16} />
                  <span>Download Price Quotation (Unpaid)</span>
                </button>
              ) : (
                <p className="checkout-quotation-hint">
                  Enter Name, Phone, and Email to unlock Price Quotation PDF.
                </p>
              )}

              <button
                type="submit"
                className="btn checkout-modal-submit"
                disabled={!canSubmit || isSubmitting}
              >
                {isSubmitting ? 'Preparing Quotation...' : 'Order via WhatsApp'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default CheckoutModal;
