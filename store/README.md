# Scarpa Sport Store (Demo)

This is a minimal React (Vite) demo for a small e‑commerce sports store. It contains:

- User signup/login (stored in localStorage for demo)
- Product listing with search and category sidebar
- Cart and placeholder checkout (no real payment gateway in demo)
- Admin dashboard to add products and see simple analytics (clicks/purchases)

Quick start

1. Open a terminal in `store/`.
2. Install dependencies:

```powershell
npm install
```

3. Start dev server:

```powershell
npm run dev
```

The app opens at `http://localhost:5173` by default.

Notes and next steps

- Checkout is a placeholder: it updates purchase counts and clears the cart. To accept real payments, integrate Stripe Checkout or Payment Intents. A server endpoint is required to create secure checkout sessions. See Stripe docs: https://stripe.com/docs/checkout
- Image upload in the admin is a placeholder (image URL). For SMB usage, add a simple backend to accept image uploads (S3 or other storage) and persist products in a database.
- To run the provided demo server (optional):

	1. Open a terminal in `store/server`.
	2. Install server deps and start:

```powershell
cd store\server
npm install
npm start
```

	The server listens on `http://localhost:4000`. When the server is running the client will attempt to load products from `http://localhost:4000/api/products`. Uploads are saved to `store/server/uploads` and served at `http://localhost:4000/uploads/<filename>`.

	To enable real Stripe Checkout, set the environment variable `STRIPE_SECRET_KEY` before starting the server. Without it the server will simulate checkout by incrementing purchase counts in `db.json`.
- Analytics are stored in product objects: `clicks` and `purchases`. For production, ship analytics to a backend/analytics service.

Files of interest

- `src/App.jsx` — App shell, state and routes
- `src/components/*` — UI components (Header, ProductList, Cart, Admin)
- `src/data/sampleProducts.js` — starter product data
- `src/utils/storage.js` — localStorage helpers

If you want, I can:

- Add a simple Node/Express backend to store products and create Stripe sessions
- Implement image uploads (multer + S3 or local storage)
- Harden auth (JWT) and persist users

Tell me which next step you'd like and I'll implement it.
