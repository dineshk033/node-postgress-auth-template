# Node Express Postgres JWT Auth

## Quickstart

1. Copy `.env.example` to `.env` and set values.
2. Run the SQL in `migrations.sql` against your Postgres database.
3. Install dependencies: `npm install`.
4. Start server: `npm run dev` (or `npm start`).

## Endpoints

- POST /api/auth/register
- body: `{ name, username, email, password, image?, bio? }`
- returns `{ user, token }`
- POST /api/auth/login
- body: `{ email, password }`
- returns `{ user, token }`
- GET /api/auth/me
- Header: `Authorization: Bearer <token>`
- returns current user

## Notes

- Passwords are hashed with bcrypt.
- JWT contains user id, username and email. Keep `JWT_SECRET` safe.
- Use HTTPS and set secure cookie / additional protections in production.
