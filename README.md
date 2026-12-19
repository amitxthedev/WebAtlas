# WebAtlas

WebAtlas is a curated resource directory (Vite + React frontend, Express + MySQL backend).

## Local development

1. Install dependencies:
   ```bash
   npm install
   npm --prefix server install
   ```
2. Create env files:
   - Copy `.env.example` to `.env`
   - Copy `server/.env.example` to `server/.env`
   - Fill in MySQL and Google OAuth values
3. Start MySQL and initialize/seed:
   ```bash
   npm --prefix server run db:init
   npm --prefix server run db:seed:full
   ```
4. Run apps:
   ```bash
   npm --prefix server run dev
   npm run dev
   ```

Frontend dev server: `http://localhost:5173`  
Backend API: `http://localhost:5000`

## VPS deployment (single service)

This repo is set up so the Express server can serve the built frontend (`dist`) and the API from the same origin.

1. Install Node.js (LTS) and MySQL on your VPS.
2. Clone the repo:
   ```bash
   git clone <your-repo-url>
   cd resourcesfree
   ```
3. Create env files:
   ```bash
   cp .env.example .env
   cp server/.env.example server/.env
   ```
4. Edit `server/.env`:
   - Set real `MYSQL_*` (or `MYSQL_URL`)
   - Set a long random `JWT_SECRET`
   - Set `GOOGLE_CLIENT_ID` and `ADMIN_EMAILS`
   - Set `CLIENT_ORIGIN` to your site URL (e.g. `https://your-domain.com`)
5. Edit `.env` (frontend build env):
   - Keep `VITE_API_URL=` empty for same-origin deploy
   - Set `VITE_GOOGLE_CLIENT_ID`
6. Install and build:
   ```bash
   npm install
   npm --prefix server install
   npm run build
   ```
7. Initialize/seed DB (first time):
   ```bash
   npm --prefix server run db:init
   npm --prefix server run db:seed:full
   ```
8. Start the server:
   ```bash
   npm run start
   ```
   The app will run on `PORT` (default `5000`).

## Production process manager (recommended)

Use PM2 or systemd to keep the server running.

PM2 example:
```bash
npm install -g pm2
pm2 start npm --name webatlas -- run start
pm2 save
pm2 startup
```

## Nginx (recommended)

Point your domain to the VPS and reverse proxy to the Node app:

```nginx
server {
  server_name your-domain.com;

  location / {
    proxy_pass http://127.0.0.1:5000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

Then add HTTPS with Certbot.

## Google OAuth

In Google Cloud Console, add your production origin to Authorized JavaScript origins:
- `https://your-domain.com`

## Notes

- Do **not** commit `.env` files or `node_modules`.
- `npm run build` creates `dist/`, which the backend serves automatically when present.
- For split frontend/backend deploys, set `VITE_API_URL` before building the frontend and configure CORS.
