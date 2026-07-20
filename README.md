# SageBite Backend

Express + TypeScript + MongoDB API for the SageBite recipe & meal planner app.

## Features

- **Email/password JWT auth** — `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/me`
- **Google OAuth via Better Auth** — `/api/auth/*` + JWT handoff at `/auth/oauth/complete`
- Recipes CRUD, favorites, Gemini AI routes (chat, meal plan, recommend, image analysis)
- Demo AI fallbacks when `GEMINI_API_KEY` is unset

## Quick start

```bash
cp .env.example .env
# set MONGO_URI, JWT_SECRET, BETTER_AUTH_SECRET, FRONTEND_URL
# optional: GEMINI_API_KEY, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET

npm install
npm run seed
npm run dev
```

API: `http://localhost:4000`

Demo user (after seed): `demo@sagebite.com` / `Demo1234!`

## Google OAuth setup

1. Create OAuth client in Google Cloud Console
2. Authorized redirect URI: `http://localhost:4000/api/auth/callback/google`
3. Set `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` and `BETTER_AUTH_URL=http://localhost:4000`
4. Frontend starts Google via Better Auth with  
   `callbackURL: http://localhost:4000/auth/oauth/complete`  
   which mints a JWT and redirects to `${FRONTEND_URL}/auth/callback?token=...`

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | tsx watch server |
| `npm run build` | compile TypeScript |
| `npm start` | run compiled server |
| `npm run seed` | seed demo user + recipes |
