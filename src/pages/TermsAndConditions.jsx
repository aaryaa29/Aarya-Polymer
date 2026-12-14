import React, { useEffect } from 'react';
import './LegalPage.css';

function TermsAndConditions() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <main className="legal-page main-content">
      <div className="legal-banner">
        <div className="container">
          <h1>Terms &amp; Conditions</h1>
          <p className="legal-updated">Effective Date: December 15, 2026 &bull; Aarya Polymer</p>
        </div>
      </div>

      <div className="container">
        <div className="legal-card">
          <section className="legal-section">
            <h2>1. General</h2>
            <p>
              By accessing this website and submitting product or bulk order enquiries to <strong>Aarya Polymer</strong> (M.I.D.C. Ahilyanagar - 414111, Maharashtra), you agree to the terms below.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Product Listings, Pricing &amp; GST</h2>
            <ul>
              <li>Displayed product prices are in Indian Rupees (INR) for the selected pack size (such as 100 ml or 500 ml) before tax.</li>
              <li>Goods and Services Tax (GST) at <strong>18%</strong> is calculated on the cart subtotal and shown before checkout. After entering your contact details, you may download an unpaid <strong>Price Quotation / Estimate</strong>; this estimate is not a Tax Invoice or proof of payment, and the official GST Tax Invoice is issued by Aarya Polymer only after payment confirmation.</li>
              <li>Freight charges and bulk-order rates are confirmed directly by our sales team on WhatsApp, email, or final invoice prior to dispatch.</li>
              <li>Product availability and pricing are subject to change without prior notice.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Orders, Email &amp; Confirmation</h2>
            <p>
              A valid email address and phone number are required when submitting a Cart Checkout or Bulk Order request so we can send order confirmations, invoices, and dispatch updates. Submitting a form sends an order enquiry to our sales team via WhatsApp and records it in our database; an order is confirmed only after Aarya Polymer verifies stock, final invoice value, and payment/dispatch terms with you.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Industrial Use &amp; Safe Handling</h2>
            <ul>
              <li>Our aerosol sprays and industrial lubricants are intended for industrial, workshop, and automotive maintenance applications.</li>
              <li>Contents are pressurized. Always follow the directions and safety cautions printed on each can (keep away from heat, sparks, open flames, and direct sunlight; store below 45&deg;C; do not puncture or incinerate).</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>5. Intellectual Property</h2>
            <p>
              All Aarya Polymer brand assets, logos, product labels, and website content belong to Aarya Polymer and may not be reproduced or redistributed for commercial use without prior written permission.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Contact &amp; Jurisdiction</h2>
            <p>
              Any disputes arising out of orders or use of this website are subject to the jurisdiction of courts in Ahilyanagar, Maharashtra, India. For questions, reach us at <strong>aaryanpolymer11@gmail.com</strong> or <strong>+91 8177906464</strong>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

export default TermsAndConditions;
