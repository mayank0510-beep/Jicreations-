# JiCreations — Handcrafted Art & E-Commerce Storefront

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![Razorpay](https://img.shields.io/badge/Payment-Razorpay-0c2340?style=flat)](https://razorpay.com/)
[![Shiprocket](https://img.shields.io/badge/Logistics-Shiprocket-7030a0?style=flat)](https://shiprocket.in/)

A high-performance, mobile-first D2C e-commerce platform for **JiCreations ("Crafting Happiness")** replicating the aesthetic and UX of the **Artistic Codezeel** theme with modern **Next.js (React 19)**, styled with tailored brand design tokens, connected to a **Headless WordPress (Hostinger)** backend bridge.

---

## 🎨 Features & Modules

- **Artistic Codezeel Design System**: Brand colors (Ruby Crimson `#9D1B28`, Floral Coral `#F47B6E`, Marigold `#F6AE2D`, Mint `#3FA796`, Linen `#FAF7F2`) & typography (Jost, Playfair Display, Outfit, Caveat).
- **7 Complete Product Collections**:
  1. MDF & Paper Cutouts
  2. Handmade Art (Ocean Resin & Lippan)
  3. Artisan Scented Candles
  4. DIY Craft Kits
  5. Personalised Stationery & Labels
  6. Festive Collections
  7. Art Workshops & Masterclasses
- **Interactive 2D Live Preview Customizer**: Real-time canvas preview for custom 3D acrylic nameplates and stationery before ordering.
- **Workshop Booking Engine**: Dual-tier registration (*Workshop Only* vs. *Workshop + Material Kit Delivered to Doorstep*).
- **Cart Drawer & Indian D2C Checkout**: Dynamic Free Shipping Progress Meter (₹999 threshold), Shiprocket PIN code delivery estimator, and 1-Click Razorpay Express Checkout.
- **SEO & Google Rich Snippets**: Pre-configured JSON-LD structured data for `Product`, `Event/Course`, `Organization`, and `BreadcrumbList`.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 🌐 Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel Dashboard](https://vercel.com/new).
3. Add your environment variables:
   ```env
   NEXT_PUBLIC_WORDPRESS_GRAPHQL_URL=https://admin.jicreations.com/graphql
   NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxxx
   SHIPROCKET_API_TOKEN=your_shiprocket_token
   NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD=999
   ```
4. Click **Deploy**.

For Hostinger Headless WordPress configuration instructions, refer to [HOSTINGER_WORDPRESS_SETUP.md](./HOSTINGER_WORDPRESS_SETUP.md).

---

## 📄 License
© 2026 Ji Creations. All rights reserved.
