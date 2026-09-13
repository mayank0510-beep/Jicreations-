# JiCreations — Hostinger Headless WordPress & Vercel Deployment Blueprint

This document details the configuration for connecting the Next.js React frontend (hosted on **Vercel**) to the Headless WordPress + WooCommerce backend (hosted on **Hostinger**), along with **Razorpay** and **Shiprocket** integration.

---

## 1. Architecture Overview

* **Frontend (Vercel)**: Next.js 15 App Router with SSR/ISR, React 19, TypeScript, TailwindCSS, Zustand Cart, and Live 2D Customizer.
* **Backend (Hostinger VPS / Cloud / Managed WordPress)**: Headless WordPress + WooCommerce + WPGraphQL + ACF Pro.
* **Payment Gateway**: Razorpay (UPI, Netbanking, Cards, EMI, PayLater).
* **Logistics & Delivery**: Shiprocket REST API (AWB generation & Tracking).

---

## 2. Hostinger WordPress Plugins Required

Install and activate the following plugins in your Hostinger WordPress Admin:

1. **WooCommerce** (Core e-commerce catalog, taxes, inventory, orders)
2. **WPGraphQL** (`wp-graphql`) — High performance GraphQL server for WordPress
3. **WooGraphQL** (`wp-graphql-woocommerce`) — Exposes WooCommerce products, variations, categories, and orders to GraphQL
4. **Advanced Custom Fields Pro (ACF Pro)** + **WPGraphQL for ACF**
   * *Custom Fields for Products*: Customizer allowed fonts, finishes, 3D layer thickness.
   * *Custom Fields for Workshops*: Workshop date, start time, Zoom link, instructor bio, seats quota, kit inclusion list.
5. **Razorpay for WooCommerce** — Enables webhook handling and direct payment link generation
6. **Shiprocket for WooCommerce** — Automatic sync of new orders into Shiprocket panel for automated dispatch
7. **WP Super Cache / LiteSpeed Cache + Redis Object Cache** — For fast GraphQL query caching on Hostinger

---

## 3. Environment Variables

Create `.env.local` in your Next.js project and configure corresponding Environment Variables on **Vercel**:

```env
# Hostinger WordPress WPGraphQL Endpoint
NEXT_PUBLIC_WORDPRESS_GRAPHQL_URL="https://admin.jicreations.com/graphql"

# Razorpay Production Keys
NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_live_xxxxxxxxxxxxxx"
RAZORPAY_KEY_SECRET="your_razorpay_secret_key"

# Shiprocket Logistics API
SHIPROCKET_EMAIL="orders@jicreations.com"
SHIPROCKET_PASSWORD="your_shiprocket_password"
SHIPROCKET_API_TOKEN="your_shiprocket_bearer_token"

# Store Settings
NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD="999"
NEXT_PUBLIC_STORE_NAME="JiCreations"
NEXT_PUBLIC_SUPPORT_WHATSAPP="+919876543210"
```

---

## 4. Custom Post Types & GraphQL Schemas

### Workshops Schema (ACF)
* `title` (String): Workshop Title
* `instructor_name` (String): Lead Trainer Name
* `event_date` (Date Picker): e.g. 2026-09-27
* `event_time` (String): e.g. 4:00 PM - 6:30 PM IST
* `mode` (Select): `Online (Zoom)` | `Studio Offline`
* `price_workshop_only` (Number): e.g. 699
* `price_with_kit` (Number): e.g. 1299
* `seats_total` (Number): 30
* `seats_booked` (Number): 24
* `kit_includes` (Repeater / Textarea): List of items included in material box

---

## 5. Webhook Automation Flow

```
User completes checkout on Next.js Storefront (Vercel)
               |
               v
Razorpay Payment Capture Webhook -> Hostinger WooCommerce
               |
               +---> Creates Order in WooCommerce (#JC-XXXXX)
               |
               +---> Shiprocket Webhook: Automatically creates AWB label & schedules courier pickup
               |
               +---> WhatsApp (Interakt / Wati API): Sends order tracking link & workshop Zoom invitation
```
