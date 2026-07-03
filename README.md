# AJK FURNITURE

Full-stack furniture shop built with React, Node.js, Express, JWT authentication, role-based admin access, and MongoDB support.

## Features

- Customer storefront with categories, search, filters, product details, reviews, cart, wishlist, and checkout.
- Customer authentication with separate admin role.
- Admin dashboard for sales metrics, products, categories, orders, customers, stock, coupons, and settings.
- Checkout opens WhatsApp with the full cart/order summary prefilled for the store owner at `2348146310400`.
- MongoDB support through `MONGO_URI`; falls back to seeded in-memory data for local demos.
- Stripe-ready checkout configuration; demo payment is enabled until Stripe keys are supplied.

## Run Locally

```bash
npm install
npm run dev
```

Frontend: http://localhost:5174  
API: http://localhost:5000

## Demo Accounts

Admin:

```text
admin@ajkfurniture.com
Admin123!
```

Customer:

```text
customer@ajkfurniture.com
Customer123!
```

## Environment

Create `backend/.env` when you are ready to use real services:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
JWT_SECRET=replace-with-a-long-secret
MONGO_URI=mongodb+srv://user:password@cluster/db
STRIPE_SECRET_KEY=sk_live_or_test_key
```
