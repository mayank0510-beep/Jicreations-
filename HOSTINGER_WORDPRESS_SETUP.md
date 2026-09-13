# JiCreations — Hostinger Headless WordPress & Vercel Deployment Blueprint

This document details the configuration for connecting the Next.js React frontend (hosted on **Vercel**) to the Headless WordPress + WooCommerce backend (hosted on **Hostinger**), along with **Razorpay** and **Shiprocket** integration.

---

## 1. Architecture Overview

* **Frontend (Vercel)**: Next.js 15 App Router with SSR/ISR, React 19, TypeScript, TailwindCSS, Zustand Cart, and Live 2D Customizer.
* **Backend (Hostinger VPS / Cloud / Managed WordPress)**: Headless WordPress + WooCommerce + WPGraphQL + ACF Pro.
* **Payment Gateway**: Razorpay (UPI, Netbanking, Cards, EMI, PayLater).
* **Logistics & Delivery**: Shiprocket REST API (AWB generation & Tracking).

---

## 2. Live Hostinger Backend Details & Credentials

* **WordPress Admin URL**: `https://jicreations.srv1566293.hstgr.cloud/wp-admin`
* **WPGraphQL Endpoint**: `https://jicreations.srv1566293.hstgr.cloud/graphql`
* **Admin Username**: `admin_jicreations`
* **Admin Password**: `JiCreations@Admin2025!`
* **Server IP**: `187.127.148.61`
* **Stack Location**: `/docker/jicreations-wordpress`
* **SSL Status**: Let's Encrypt Active (Automated via Traefik reverse proxy)

---

## 3. Hostinger WordPress Plugins Active

The following headless plugins are installed and active on the server:

1. **WooCommerce** (`11.1.0`) — Product catalog (INR currency default), inventory, and order processing.
2. **WPGraphQL** (`2.22.3`) — Headless GraphQL server for WordPress.
3. **WooGraphQL** (`wp-graphql-woocommerce` `1.0.3`) — Exposes WooCommerce products, carts, and categories to GraphQL.
4. **Advanced Custom Fields (ACF)** (`6.8.10`) — Custom schema fields for live 2D customizer & workshops.
5. **Redis Object Cache** (`2.8.0`) — In-memory Redis caching for sub-millisecond GraphQL queries.
6. **Headless CORS Plugin** (Must-Use `cors.php`) — Allows cross-origin API calls from Vercel.

---

## 4. Environment Variables for Vercel

In your Vercel Project Settings -> **Environment Variables**, set:

```env
# Live Hostinger WordPress WPGraphQL Endpoint
NEXT_PUBLIC_WORDPRESS_GRAPHQL_URL="https://jicreations.srv1566293.hstgr.cloud/graphql"

# Razorpay Production / Test Keys
NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_test_your_key_id"
RAZORPAY_KEY_SECRET="your_secret_key"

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
