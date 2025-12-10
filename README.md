# PaveTheWay.AI – Mobile App (Frontend)

React Native / Expo Router app for the admissions companion experience. This build includes:

- Token-based authentication screens (login + optional register) wired for a Django REST API.
- Token persistence via SecureStore and an auth gate that routes users to the dashboard once signed in.
- Global state with Redux Toolkit (clean separation of services → store → UI).
- A static dashboard + resources screen inspired by PaveTheWay’s brand, ready to wire to live data.

## Prerequisites

- Node 18+ and npm
- Expo CLI (`npx expo`)
- A Django REST API that exposes `POST /auth/login/` and `POST /auth/register/` and returns a token in `token` or `access`.

## Environment

The frontend reads the API base from `EXPO_PUBLIC_API_URL`. Create a `.env` file in the project root:

```
EXPO_PUBLIC_API_URL=http://localhost:8000/api
```

Update the URL if your backend runs elsewhere or under a different path.

## Install & run

```bash
npm install
npx expo start
```

Press `a`/`i`/`w` in the Expo CLI to open Android, iOS, or web respectively.

## Auth flow

- `services/api-client.ts` / `services/auth-service.ts` – API layer.
- `store/authSlice.ts` – Redux Toolkit slice with thunks for login/register/hydrate/logout.
- `providers/auth-provider.tsx` – Redux Provider wrapper + `useAuth` hook for UI consumption.
- `app/(auth)/login.tsx` – email/password sign-in; on success stores the token and routes to the dashboard.
- `app/(auth)/register.tsx` – optional account creation; if the backend returns a token the user is kept signed in, otherwise they’re routed to login.
- Tokens are stored in **SecureStore** (`expo-secure-store`) under the key `ptw_auth_token`.
- Routing guard lives in `app/_layout.tsx` and will redirect unauthenticated users to `/login`.

## Dashboard

- `app/(tabs)/index.tsx` – greeting, priority cards, deadline list, and quick wins (static data for now).
- `app/(tabs)/explore.tsx` – “Resources” view with checklist and library tiles.

## Notes & assumptions

- API endpoints are assumed to be `/auth/login/` and `/auth/register/` under `EXPO_PUBLIC_API_URL`.
- Responses should include a `token` (preferred) or `access` field and may include a `user` object with `name`/`email`.
- Secrets are never hard-coded; configure via `.env`.

## What’s next

- Wire dashboard cards to live Django endpoints (essays, recs, deadlines).
- Add token refresh handling if using JWT (refresh flow not implemented here).
- Add analytics/telemetry and richer error states as needed.
