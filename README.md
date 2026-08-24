# Fieldstore — MERN E-Commerce Web Application

A full-stack e-commerce application built with **MongoDB, Express.js, React.js, and Node.js**.

## Features

- **Auth & RBAC** — JWT-based authentication with `customer` and `admin` roles enforced via middleware.
- **Product catalog** — full CRUD (admin-only writes), text search, category filtering, price range and sorting, pagination.
- **Cart** — persisted per-user in MongoDB, add/update/remove/clear.
- **Checkout & orders** — cart converts to an order, stock is decremented, order history for customers, order status management for admins.
- **Admin dashboard** — manage products and update order statuses.
- **Responsive React UI** — built with Tailwind CSS, React Router, and Context API for auth/cart state.

## Tech stack

| Layer     | Tech |
|-----------|------|
| Frontend  | React 18, Vite, React Router, Tailwind CSS, Axios |
| Backend   | Node.js, Express.js |
| Database  | MongoDB, Mongoose |
| Auth      | JWT, bcrypt |

## Project structure

```
ecommerce-mern/
├── backend/
│   ├── config/db.js
│   ├── models/           # User, Product, Order
│   ├── middleware/auth.js  # JWT verification + role-based authorize()
│   ├── controllers/
│   ├── routes/
│   ├── seed.js           # sample data + admin user
│   └── server.js
└── frontend/
    └── src/
        ├── api/axios.js
        ├── context/       # AuthContext, CartContext
        ├── components/
        ├── pages/
        └── App.jsx
```

## Getting started

### Prerequisites
- Node.js 18+
- A MongoDB instance (local or Atlas)

### 1. Backend

```bash
cd backend
cp .env.example .env    # fill in MONGO_URI and JWT_SECRET
npm install
npm run seed             # optional: creates admin@example.com / Admin@123 + sample products
npm run dev               # starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev               # starts on http://localhost:5173, proxies /api to :5000
```

Visit `http://localhost:5173`. Register a normal account, or log in as the seeded admin to manage products and orders at `/admin`.

## API overview

| Method | Route                     | Access        | Description                  |
|--------|---------------------------|---------------|-------------------------------|
| POST   | /api/auth/register        | Public        | Create account                |
| POST   | /api/auth/login           | Public        | Log in, returns JWT           |
| GET    | /api/auth/me              | Auth          | Current user                  |
| GET    | /api/products              | Public        | List/search/filter products   |
| GET    | /api/products/:id          | Public        | Product detail                |
| POST   | /api/products              | Admin         | Create product                |
| PUT    | /api/products/:id          | Admin         | Update product                |
| DELETE | /api/products/:id          | Admin         | Delete product                |
| GET    | /api/cart                  | Auth          | Get current user's cart       |
| POST   | /api/cart                  | Auth          | Add item to cart              |
| PUT    | /api/cart/:productId       | Auth          | Update item quantity          |
| DELETE | /api/cart/:productId       | Auth          | Remove item                   |
| POST   | /api/orders                 | Auth          | Place order from cart         |
| GET    | /api/orders/my              | Auth          | Current user's orders         |
| GET    | /api/orders                 | Admin         | All orders                    |
| PUT    | /api/orders/:id/status       | Admin         | Update order status           |

## Publishing this to your own GitHub repo

```bash
cd ecommerce-mern
git init
git add .
git commit -m "Initial commit: MERN e-commerce app"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Notes / possible extensions
- Payments are not integrated — `Checkout` currently just captures a shipping address and creates the order record. Wiring in Stripe would be the natural next step.
- Add image upload (e.g. Cloudinary/S3) instead of raw image URLs.
- Add refresh tokens / token rotation for longer-lived sessions.
