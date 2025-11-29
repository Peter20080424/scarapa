# Scarpa Server

Simple Express server used by the Scarpa demo.

Endpoints:
- `GET /api/products` — list products
- `POST /api/products` — add a product (admin; no auth in demo)
- `POST /api/upload` — multipart file upload (form field `file`)
- `POST /api/create-checkout-session` — accepts `{ cart: [...] }` and returns `{ url }`. If `STRIPE_SECRET_KEY` is set in the environment, it will call Stripe Checkout; otherwise it simulates checkout by incrementing purchase counts in `db.json`.

Admin/auth (demo)
- `POST /api/admin/login` — POST `{ email, password }` to receive a JWT token. For the demo the admin email/password are read from environment variables `ADMIN_EMAIL` and `ADMIN_PASSWORD` (defaults shown below). The returned token should be sent in `Authorization: Bearer <token>` to protected endpoints.

Protected endpoints:
- `POST /api/products` — requires Authorization: Bearer token
- `POST /api/upload` — requires Authorization: Bearer token

Run:

```powershell
cd server
npm install
$env:STRIPE_SECRET_KEY = "sk_test_..."  # optional if you want Stripe
npm start
```

Server runs on port `4000` by default.

Note: For production, secure the admin endpoints and store Stripe keys safely.

Environment variables (optional):
- `ADMIN_EMAIL` — admin login email (default: `admin@scarpa.local`)
- `ADMIN_PASSWORD` — admin password (default: `password`)
- `ADMIN_JWT_SECRET` — secret used to sign JWTs (default: `dev-secret-token`)

