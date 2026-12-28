# JCC backend

NestJS API for notices, photos and admission inquiries. Needs **Node.js 24** and **PostgreSQL** (tested on 18, hosted on Neon).

## First-time setup

```sh
cd backend
npm ci
```

1. Copy `.env.example` to `.env` if there is no `.env` yet.
2. Set `DATABASE_URL` to your PostgreSQL address. On [Neon](https://neon.com), use the pooled address there and the direct one (without `-pooler`) in `DATABASE_URL_UNPOOLED`.
3. Create the tables and the first staff account:

```sh
npm run migrate
npm run admin -- create
npm run dev
```

On its first start the API stores the website's first words and the logo (`src/content/content.initial.ts`, `initial-images/`). It never overwrites what staff saved later.

The API is then at http://127.0.0.1:4000/api/v1. `GET /health` confirms the database is reachable; `GET /health/awake` only that the API is running. Start the site from `../frontend`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Rebuild and restart on change |
| `npm run build`, `npm start` | Production build and start |
| `npm run migrate`, `npm run migrate:revert` | Apply all pending migrations, or undo the latest one (**undoing the first deletes all data**). If someone emptied every table, the list of applied migrations included, it notes the ones whose tables exist and applies the rest |
| `npm run admin -- create` | Add an admin. The password prompt is hidden |
| `npm run admin -- reset-password` | Change a password and sign out that admin everywhere |
| `npm run seed:demo` | Add clearly labelled sample content to an empty development database |
| `npm run media:cleanup` | Remove unused uploads older than 24 hours. The running API also does this hourly |
| `npm test`, `npm run lint`, `npm run typecheck` | Checks. Tests erase and rebuild `jcc_test` only; names not ending in `_test` or `_e2e` are refused |

## Settings

See `.env.example`. Values already set in the environment win over the file.

- Whatever `DATABASE_URL` points at is what `npm run dev` changes. Use a separate database or Neon branch for development once the site is live.
- Uploads are kept in the database, so hosting needs no disk. `STORAGE_DIR` is only the folder an earlier version used: `npm run migrate` and every start copy files still in use from there.
- Tests use the same server as `DATABASE_URL` but switch to the databases in `local-databases.sql`, which must exist. Prefer a local PostgreSQL: set both `DATABASE_URL` and `DATABASE_URL_UNPOOLED` in the terminal before running them.
- A database on another machine is always contacted over TLS with a verified certificate.
- `ALLOWED_ORIGINS` must list the exact public address of the site, otherwise forms are refused.
- `TRUST_PROXY_HOPS` is the number of proxies that add `X-Forwarded-For`. If it is wrong, all visitors share one rate limit, or can dodge it.
- Rate limits are kept in memory, so run one API process.
- `NODE_ENV=production` marks the session cookie `Secure`, so the site must use HTTPS.

## Staying awake on Render

Render puts a free service to sleep after 15 minutes without a request, and the next visitor waits up to a minute. On Render the API therefore requests its own `/api/v1/health/awake` every 5 minutes (`src/common/keep-awake.ts`). Render provides the address in `RENDER_EXTERNAL_URL`, so there is nothing to set up; elsewhere it is off.

- It cannot wake a service that is already asleep or suspended. One visit does.
- A workspace gets 750 free hours a month and one service that never sleeps uses up to 744. A second free web service in the same workspace would get both suspended until the next month.
- Do not point an uptime monitor at `/health` every few minutes: it queries the database, which then never sleeps and uses up Neon's free compute hours. Use `/health/awake`.

## API

All paths start with `/api/v1`. JSON uses camelCase keys, string IDs, UTC ISO timestamps and lowercase enum values.

**Lists** take `page` (from 1) and `pageSize` (default 12, maximum 50) and return `{ items, page, pageSize, total }`.

**Errors** are `{ code, message, fieldErrors? }`, for example:

```json
{ "code": "validation_failed", "message": "Please check the highlighted fields.",
  "fieldErrors": { "phone": "Enter a valid phone number, for example 98XXXXXXXX or +977 98XXXXXXXX." } }
```

| Status | `code` |
| --- | --- |
| 400 | `validation_failed` (unsupported fields included), `bad_request`, `not_accepted` (honeypot) |
| 401 | `unauthenticated`, `invalid_credentials` |
| 403 | `csrf_failed`, `origin_rejected` |
| 404 | `not_found` |
| 409 | `media_unavailable`, `content_changed` (someone else saved first) |
| 413 | `file_too_large` |
| 429 | `rate_limited`, with a `Retry-After` header in seconds |
| 500 | `server_error` |

### Public

| Route | Notes |
| --- | --- |
| `GET /notices` | `q` (title and summary, up to 100 characters), `category` = `general`, `admission`, `exam`, `event`. Pinned first, then newest. Returns `id, slug, title, summary, category, pinned, publishedAt, image, document` |
| `GET /notices/:slug` | Adds `body`. 404 unless published |
| `GET /gallery` | `{ id, image, caption }` for visible photos |
| `GET /content` | All website words and pictures by section: `college`, `home`, `about`, `facts`, `courses`, `admission`, `faq`, `contact`, `pages`. Images are `image` or `null` |
| `POST /inquiries` | `{ submissionId, fullName, phone, email?, programInterest?, message?, consent: true }` returns `201 { "received": true }`. Sending the same `submissionId` again is safe |
| `GET /media/:id/image`, `GET /media/:id/thumbnail` | WebP, up to 1920px and 640px on the long side. Public only while a visible photo, a published notice or the website content uses the image; otherwise staff only, and 404 for everyone else. Browsers must revalidate each use |
| `GET /documents/:id/file`, `/preview`, `/thumbnail` | The PDF, and its first page as WebP (1600px and 640px). Public only while a published notice uses it |

`document` is `{ id, name, url, previewUrl, thumbnailUrl, pages, size, width, height }` or `null`. `image` is `{ id, url, thumbnailUrl, altText, width, height }` or `null`.

Inquiry limits: name 2 to 100 characters, phone 7 to 15 digits with `+ ( ) - .` and spaces, email 254, program 120, message 1000.

### Staff

`POST /auth/login` takes `{ email, password }`. Login and `GET /auth/me` return `{ admin: { id, email }, csrfToken }`. The session is an HttpOnly cookie. Every staff request that changes data, and `POST /auth/logout`, needs the `X-CSRF-Token` header.

| Route | Notes |
| --- | --- |
| `GET /admin/dashboard` | `{ counts: { newInquiries, publishedNotices, visiblePhotos }, recentInquiries }` |
| `GET /admin/notices` | Also filters by `status` = `draft`, `published`, `archived`. Newest created first |
| `POST /admin/notices` | Requires `title` (200), `summary` (400), `body` (20,000), `category`. Optional `status` (default `draft`), `pinned`, `publishedAt`, `imageId`, `imageAltText` (300), `documentId` |
| `GET`, `PATCH`, `DELETE /admin/notices/:id` | PATCH takes any of the fields above. The slug never changes |
| `POST /admin/media` | Multipart: one `file` (JPEG, PNG or WebP, 5 MB, 40 megapixels) and `altText`. Returns `image` |
| `DELETE /admin/media/:id` | 409 while something uses the image |
| `POST /admin/documents` | Multipart: one `file` (PDF, 5 MB, no password). Returns `document` |
| `DELETE /admin/documents/:id` | 409 while a notice uses it |
| `GET /admin/gallery` | Optional `visible` = `true` or `false`. Adds `visible`, `sortOrder` |
| `POST /admin/gallery` | `{ mediaId, caption?, visible? }`. New photos go first |
| `PATCH`, `DELETE /admin/gallery/:id` | PATCH takes `caption`, `visible`, `altText` |
| `PUT /admin/gallery/order` | `{ ids }`: those photos trade places among themselves; others stay put |
| `GET /admin/content` | Every section: `key, title, fields, icons, version, data` |
| `GET /admin/content/:key` | One section, the same way |
| `PUT /admin/content/:key` | `{ version, data }` with every field. Images are `{ id, altText? }` or `null`. Problems are named by path, such as `items.0.name`. Replaced pictures are deleted when nothing else uses them |
| `GET /admin/inquiries` | Optional `status` = `new`, `contacted`, `closed`. Newest first |
| `POST /admin/inquiries/search` | `{ q?, status?, page?, pageSize? }`. Name or phone; kept out of the address on purpose |
| `GET`, `PATCH`, `DELETE /admin/inquiries/:id` | PATCH takes `status`, `privateNotes` (5000) |

`publishedAt` is set when a notice is first published and kept through archiving and republishing. Staff may set an earlier date, not a future one.

## Backups

The database holds everything, uploads included. Keep copies on another machine:

```sh
pg_dump "$DATABASE_URL_UNPOOLED" > jcc-backup.sql
```

To restore, load the SQL into an empty database with `psql`. Inquiry backups contain personal data, so restrict who can open them.

## Old inquiries

Staff delete an inquiry from its page in the admin area. **The college must decide how long to keep inquiries**; nothing is deleted automatically. Deleted records stay in older backups until those are removed too.

## Production notes

Run `npm ci`, `npm run build`, `npm run migrate`, then keep `npm start` running with a process manager. Keep the API on a private address and send `/api/v1` to the API through the website or the web server.
