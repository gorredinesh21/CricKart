# CrickKart — Cricket Equipment E-Commerce App

CrickKart is a full-stack **MERN** (MongoDB, Express, React, Node.js) e-commerce
platform for cricket equipment, with a Material-UI interface. It ships with both
a customer storefront and an admin dashboard.

> **Attribution:** This project was originally based on the open-source MIT-licensed
> [CricketWeapon-Store](https://github.com/MehraDevesh2022/mern-ecommerce-CricketWeapon-Store)
> by Devesh. It has since been rebranded as CrickKart and extended with additional
> features. The original MIT license is retained in [`LICENSE`](./LICENSE).

## Introduction

CrickKart provides a complete online shopping experience — product browsing,
cart and wishlist, secure checkout, order tracking, and a full admin panel for
managing products, orders, and users.

## Tech Stack

![MongoDB](https://img.shields.io/badge/-MongoDB-green) ![Express](https://img.shields.io/badge/-Express-blue) ![React](https://img.shields.io/badge/-React-blue) ![Node.js](https://img.shields.io/badge/-Node.js-green) ![Material-UI](https://img.shields.io/badge/-Material--UI-blue) ![Stripe](https://img.shields.io/badge/-Stripe-blue) ![Mongoose](https://img.shields.io/badge/-Mongoose-green) ![Redux](https://img.shields.io/badge/-Redux-purple)

## Dummy User Accounts (for local testing)

| Email (Normal User) | Password | Email (Admin)     | Password  |
| ------------------- | -------- | ----------------- | --------- |
| user2@gmail.com     | user1234 | admin@gmail.com   | admin@123 |
| user3@gmail.com     | user1234 | admin01@gmail.com | user1234  |

## Project Configuration Guide

### Cloudinary (image hosting)
- Create a [Cloudinary](https://cloudinary.com/) account.
- From the dashboard, copy the cloud name, API key, and API secret.

### Stripe (payments)
- Create a [Stripe](https://stripe.com/) account.
- From the dashboard, copy the publishable key and secret key.

### Nodemailer (email)
- Use a Gmail account with an app password (or any SMTP provider).
- Set `SMTP_MAIL` and `SMTP_PASSWORD` in your `.env`.

### MongoDB
- Create a [MongoDB](https://www.mongodb.com/) cluster (or run locally).
- Copy the connection string into `MONGO_URI` / `DB_LINK`.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/gorredinesh21/crickkart.git
   cd crickkart
   ```
2. Install dependencies:
   ```bash
   npm install
   cd frontend
   npm install
   cd ..
   ```
3. Create a `config` folder inside `backend/`, then a `config.env` file inside it
   (see `backend/config/config.env.example` for all required variables):
   ```bash
   PORT=5000
   DB_LINK="mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority"
   NODE_ENV=development
   JWT_SECRET=<jwt-secret-key>
   JWT_EXPIRE=5d
   COOKIE_EXPIRE=5
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SERVICE=gmail
   SMTP_MAIL=<smtp-email>
   SMTP_PASSWORD=<smtp-password>
   CLOUDINARY_NAME=<cloudinary-name>
   API_KEY=<api-key>
   API_SECRET=<api-secret>
   FRONTEND_URL=http://localhost:3000
   STRIPE_API_KEY=<stripe-publishable-key>
   STRIPE_SECRET_KEY=<stripe-secret-key>
   ```
4. Run the app:
   ```bash
   # backend (from project root)
   npm start
   # frontend (in a second terminal)
   cd frontend && npm start
   ```

## Features

### Customer
| Feature | Description |
| ------- | ----------- |
| Authentication | JWT-based secure login and registration |
| Password Reset | Reset password via emailed reset link |
| Profile Management | Update name, email, password, and picture |
| Shopping Cart | Add items and apply coupon codes |
| Wishlist | Save products to a personal wishlist |
| Product Reviews | Logged-in users can review products |
| Order Tracking | Track the status of orders |
| Payments | Secure checkout via Stripe |
| Advanced Search | Filter by price, category, and rating |
| State Management | Global state with Redux |

### Admin
| Feature | Description |
| ------- | ----------- |
| Admin Dashboard | Admin-only control panel |
| User Management | View, delete, and promote users |
| Product Management | Create/edit products and manage stock |
| Review Management | View and delete product reviews |
| Order Management | View and update all orders |
| Role-Based Access | Restrict admin features by role |

## Deployment (Vercel)

The included `vercel.json` builds the backend (`backend/server.js`) and serves
the frontend production build (`frontend/build`). Run `npm run build` inside
`frontend/` before deploying, push to GitHub (ignoring `node_modules` and
`.env`), and import the repo in Vercel with your environment variables set.

## License

Released under the [MIT License](./LICENSE).
