# UniLink client

React and Vite frontend for the UniLink Telegram Mini App. The Flask API lives
in `../server`.

## Local development

1. From this directory, install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`. Keep `VITE_API_URL=http://localhost:5000`
   for the local Flask API, or set it to the deployed API origin.
3. Configure the backend using `../server/.env.example` as a template, create
   the PostgreSQL database, and apply migrations from `../server` with
   `./scripts/migrate.sh up`. Keep `DEV_AUTH_ENABLED=true` for local development.
4. Start Flask from `../server` with
   `flask --app wsgi run --debug --host 0.0.0.0`.
5. Start Vite from this directory with `npm run dev`. In a regular browser,
   choose a development test account on the sign-in screen. In Telegram, the
   app continues to sign in with verified Telegram `initData`.

The test accounts are persisted in the local database and use the same API
routes as regular accounts. The first development sign-in seeds ten complete
profiles (five male, five female); `New student` exercises onboarding. Sign
into two accounts in separate browser sessions to test reciprocal likes,
matches, contact sharing, and safety flows.

The backend must allow the Vite origin through `CORS_ORIGINS`. The default
backend configuration allows `localhost` ports 3000, 3001, and 5173.
For deployment, set `VITE_API_URL` to the API origin and set the backend's
`CORS_ORIGINS` to the exact frontend origin.
When opening the Mini App from another device, point `VITE_API_URL` at the
development machine's LAN address and include the frontend's LAN origin in
`CORS_ORIGINS`.

The Telegram login token is held in memory. Reloading the page clears it and
requires signing in again.

## Profile photo upload contract

Request `POST /photo/upload-signature` with the authenticated session token
before uploading. Submit the returned values to Cloudinary's `upload_url` as a
multipart form with these fields:

- `file`: the selected image file.
- `api_key`: the returned Cloudinary API key.
- `timestamp`, `signature`, `folder`, `type`, and `allowed_formats`: the
  corresponding values returned by the API.

The server signs the timestamp, folder, type, and allowed formats. Keep those
values exactly as returned; changing them makes the signature invalid. The
folder is scoped to the authenticated user's id. The API secret is never sent
to the client. This flow does not enforce a maximum file size or verify live-
camera capture; both are client-side only.
