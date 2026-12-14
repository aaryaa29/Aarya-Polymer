# Aarya Polymer

Official web storefront and enquiry portal for **Aarya Polymer** (est. 2017) - manufacturer of industrial aerosol sprays, mould release agents, electrical contact cleaners, and protective lubricants in M.I.D.C. Ahilyanagar, Maharashtra.

Live Site: https://aarya-polymer.netlify.app

## Features

- **Product Catalog**: 10 industrial aerosol products with `100 ml` and `500 ml` pack-size selectors, live pricing, and glass-blur detail cards on hover/tap.
- **Shopping Cart & 18% GST**: Editable quantities, itemized Subtotal, `GST (18%)`, and Grand Total calculation.
- **International Phone Input**: Powered by `intl-tel-input` (defaulting to India `+91` with searchable country codes).
- **WhatsApp Checkout & Price Quotation PDF**: Sends itemized order enquiries directly to WhatsApp and generates an unpaid Price Quotation PDF (`jsPDF`) once customer contact details are entered.
- **Bulk Order Enquiries**: Dedicated form for custom & wholesale factory quotes.
- **Supabase Integration**: Stores customer enquiries (`public.enquiries`) and maintains the product catalog (`public.products`).
- **Company & Legal Pages**: Includes `/about`, `/privacy-policy`, and `/terms-and-conditions`.

## Tech Stack

- React 18 + Vite 5 + React Router 7
- `intl-tel-input`, `jspdf`, `lucide-react`
- `@supabase/supabase-js`
- Hosted on Netlify

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and set your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-publishable-key
   ```
3. Run the SQL in `supabase/schema.sql` in your Supabase SQL Editor to create the `products` and `enquiries` tables.
4. Start the development server:
   ```bash
   npm run dev
   ```

## Build & Deployment

```bash
npm run build
```

Configured via `netlify.toml` and `public/_redirects` for SPA routing (`/* -> /index.html`).

## Business Contact

- **Address**: Plot No. 62, Sr. No. 290/B, Behind R.S. Engineering, M.I.D.C. Ahilyanagar - 414111, Maharashtra
- **GSTIN**: `27ACPPT2659H2ZX`
- **Phone / WhatsApp**: `+91 8177906464` / `+91 8237583641`
- **Email**: `aaryanpolymer11@gmail.com`
