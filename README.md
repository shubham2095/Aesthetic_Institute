# Aesthetic Institute of India

Website, admin panel and API.

| Folder | What it is | Built with |
|---|---|---|
| `client/` | Public website | React 19, Vite, Tailwind CSS 4, React Router, Swiper, Motion |
| `admin/` | Admin panel, served at `/admin` | React 19, Vite, Tailwind CSS 4, Recharts, Quill |
| `server/` | API, served at `/api` | Node.js, Express 5, MySQL, Zod, JWT login |

## Run on your computer

Needs Node.js 22.22 or newer and MySQL (XAMPP is fine; start MySQL first).

```powershell
npm install
```

Create `server/.env` from `server/.env.example` and set `JWT_SECRET` to any random text of 32 characters or more. Skip this if `server/.env` already exists.

```powershell
npm run db:setup
```

This creates the `aesthetic_institute` database and fills empty tables with the current site content.

```powershell
npm run admin:create -- you@example.com "Your Name"
```

It asks for a password of at least 10 characters. Run it again with the same email to change the password.

```powershell
npm run dev
```

- Website: http://localhost:5173
- Admin: http://localhost:5174/admin/
- API: http://localhost:5000/api

## Run as one app (live server)

```powershell
npm run build
```

```powershell
npm start
```

The website, `/admin` and `/api` are then all served on port 5000.

On the live server set `NODE_ENV=production`, `SITE_URL=https://your-domain`, the MySQL details and a new `JWT_SECRET` in `server/.env`.

Uploaded files are saved in `server/public/uploads/media` unless the Cloudinary settings are filled in. That folder is not in Git, so back it up and keep it when you redeploy.
