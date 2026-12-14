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
            <h2>2. Product Listings &amp; Pricing</h2>
            <ul>
              <li>Displayed prices are in Indian Rupees (INR) for the selected pack size (such as 100 ml or 500 ml).</li>
              <li>Applicable GST, freight, and bulk-order discounts are confirmed directly by our sales team on WhatsApp or proforma invoice prior to dispatch.</li>
              <li>Product availability and pricing are subject to change without prior notice.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Orders &amp; Confirmation</h2>
            <p>
              Submitting the Cart Checkout or Bulk Order form sends an order enquiry to our sales team via WhatsApp and our enquiry log. An order is considered confirmed only after Aarya Polymer verifies stock, final invoice value, and payment/dispatch terms with you.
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
