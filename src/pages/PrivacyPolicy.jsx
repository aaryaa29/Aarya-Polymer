import React, { useEffect } from 'react';
import './LegalPage.css';

function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <main className="legal-page main-content">
      <div className="legal-banner">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p className="legal-updated">Effective Date: December 15, 2026 &bull; Aarya Polymer</p>
        </div>
      </div>

      <div className="container">
        <div className="legal-card">
          <section className="legal-section">
            <h2>1. Who We Are</h2>
            <p>
              This website is operated by <strong>Aarya Polymer</strong> (GSTIN: 27ACPPT2659H2ZX), located at Plot No. 62, Sr. No. 290/B, Behind R.S. Engineering, M.I.D.C. Ahilyanagar - 414111, Maharashtra, India.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Information We Collect</h2>
            <p>
              When you place an order enquiry through our Cart Checkout or submit a Bulk Order request, we require the following contact details:
            </p>
            <ul>
              <li>Full Name or Company Name</li>
              <li>Phone Number (including country dial code)</li>
              <li>Email Address (mandatory for order confirmations, price quotations, final GST tax invoices, and enquiry follow-ups)</li>
              <li>Requested products, pack sizes, quantities, and order notes</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. How We Use Your Information</h2>
            <p>Your submitted details are used strictly to process your order enquiry and communicate with you:</p>
            <ul>
              <li>To prepare and open your pre-filled order message on WhatsApp with our sales desk</li>
              <li>To email order confirmations, proforma/GST invoices, quotation updates, and dispatch information</li>
              <li>To store your enquiry record securely in our order management system so our team can manage fulfillment and GST invoicing</li>
              <li>We do not sell, rent, or trade your email address or phone number to third-party marketers</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. Third-Party Services</h2>
            <p>
              Submitting an order or bulk enquiry opens WhatsApp (wa.me) to message our sales number and securely logs your enquiry so our sales team can respond promptly. Your use of WhatsApp is also governed by WhatsApp&apos;s own privacy policy.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Data Retention &amp; Contact</h2>
            <p>
              We retain enquiry records only as long as needed for order fulfillment, customer support, and applicable GST/business record-keeping. To request an update or deletion of your enquiry details, please contact us:
            </p>
            <ul>
              <li>Email: aaryanpolymer11@gmail.com</li>
              <li>Phone / WhatsApp: +91 8177906464 / +91 8237583641</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}

export default PrivacyPolicy;
