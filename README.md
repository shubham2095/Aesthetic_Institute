# Aesthetic Institute of India

Website, admin panel and API in one project.

| Folder | What it is | Built with |
|---|---|---|
| `client/` | One React app: the public website, and the admin panel at `/admin` | React 19, Vite, Tailwind CSS 4, React Router |
| `server/` | API at `/api`, pictures and videos at `/uploads` | Node.js, Express 5, Sequelize, MySQL |

All pictures, videos and website data are stored in MySQL. See [ARCHITECTURE.md](ARCHITECTURE.md).

## Run on your computer

Needs Node.js 22.22 or newer and MySQL (XAMPP is fine; start MySQL first).

Install the packages (this also installs the website's packages and builds it):

```powershell
npm install
```

Copy `.env.example` to `.env` and set `JWT_SECRET` to any random text of 32 characters or more. Skip this if `.env` already exists.

Create the database and load the website's content, pictures and videos:

```powershell
npm run db:setup
```

Create your admin login:

```powershell
npm run admin:create -- you@example.com "Your Name"
```

It asks for a password of at least 10 characters (visible while you type). Run it again with the same email to change the password.

```powershell
npm run dev
```

- Website: http://localhost:5173
- Admin: http://localhost:5173/admin
- API: http://localhost:5000/api

## Database commands

| Command | What it does |
|---|---|
| `npm run db:create` | Creates the empty database |
| `npm run db:migrate` | Creates or updates the tables |
| `npm run db:seed` | Loads the starting content. Each file runs once per database, so your edits are not overwritten |
| `npm run db:setup` | All three above |
| `npm run db:reset` | **Deletes every table**, including leads, certificates, uploads and admin logins, then loads the starting content. Blocked when `NODE_ENV=production` |

## Search engines (SEO)

- Set `CLIENT_URL` to the real domain on the live server. Canonical links, `sitemap.xml` and `robots.txt` use it.
- Page titles and descriptions: Admin → Website Content → **Seo** → Pages. The browser tab shows only the institute's name, as on the old website (programme and FACCON pages keep their own); the page titles here are used for share previews. Business name, address, phone and share picture: **Seo** → Organisation.
- Course and blog pages build their own title and description from the course or blog. Programme pages use Website Content → Data → Programmes.
- The page tags are added by the server, so check them with `npm run build` and `npm start`, then view a page's source.
- AI assistants (ChatGPT, Claude, Perplexity) read the page text the server puts in the HTML, and the site summary at `/llms.txt`.
- If you already had a database before these tags were added, run `npm run db:seed` once.

## Email for the forms (SMTP)

Contact, FACCON and enrolment forms are saved in the admin and also emailed to `MAIL_TO`. Fill `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` and `SMTP_PASS` in `.env` (for Gmail use an App password), then:

```powershell
npm run mail:test
```

Restart the server after changing `.env`. At most 60 emails are sent per hour, so a flood of fake forms cannot fill the inbox.

## Data from the old website

Unzip the old database export outside the project (it holds personal details), then:

```powershell
npm run db:import -- "C:\path\to\database"
```

It adds certificates (with their pictures) and enquiry, FACCON and enrolment entries that are not here yet. Payment records are not imported.

## Back up

The database holds everything, so one file is a full backup:

```powershell
C:\xampp\mysql\bin\mysqldump.exe --host=127.0.0.1 -u root --hex-blob aesthetic_institute --result-file=site-backup.sql
```

## Put it on a live server

Set these variables on the server: `NODE_ENV=production`, `CLIENT_URL=https://your-domain`, the `DB_` details and a new `JWT_SECRET`. For the first start, also set `RUN_MIGRATIONS=true` and `RUN_SEEDS=true` if you cannot run commands there.

`npm install` also builds the website (`client/dist`), so hosting that offers no build command, such as Hostinger's Express setup, needs nothing extra.

```powershell
npm install
```

```powershell
npm start
```

The website, `/admin`, `/api` and `/uploads` are then all served by that one process.
