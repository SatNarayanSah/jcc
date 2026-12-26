# JCC website

Next.js site for visitors and college staff. Needs **Node.js 24** and the API in `../backend`.

## Run it

```sh
cd frontend
npm ci
npm run dev
```

Open http://localhost:3000. Staff sign in at `/admin` with an account made by `npm run admin -- create` in the backend. The defaults work locally; to change them, copy `.env.example` to `.env.local`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build`, `npm start` | Production build and start on port 3000 |
| `npm run lint`, `npm run typecheck` | Checks |
| `npm run test:e2e` | Browser tests |

Browser tests need `npx playwright install chromium` once, a fresh `npm run build` in **both** folders, and the `jcc_e2e` database from the backend README. They erase and rebuild `jcc_e2e` only, and use ports 3100 and 4100.

## How it fits together

- The browser only talks to this site. `proxy.ts` passes `/api/v1/*` to `API_INTERNAL_URL`, so there is one address and no cross-site setup. It is read when the server starts, so one build works anywhere.
- Public pages read the API on every request. Staff changes appear on the next page load without a rebuild.
- Staff pages check the session on the server before rendering, and the API checks it again on every request.
- Uploaded pictures bypass the Next.js image cache on purpose. That cache could keep showing a photo after staff hide it.

## Dropdowns

Use `components/dropdown.tsx` instead of `<select>`, so every dropdown looks and behaves the same:

```tsx
<Field name="category" label="Category">
  {(control) => <Dropdown {...control} label="Category" options={toOptions(CATEGORY_LABELS)} defaultValue="general" />}
</Field>
```

Pass `value` and `onChange` instead of `defaultValue` to control it yourself.

## Changing words and pictures

Sign in at `/admin` and open **Website**: choose a page, then click anything in the preview, or choose a part in the list. The preview is the real page and changes while you type; visitors see it after **Save changes**. **Courses** is the same editor for adding, changing, reordering and deleting courses. All words, courses, questions, contact details and pictures, the logo included, are in the database and show on the next page load; nothing is rebuilt. An empty contact detail is hidden, and an unknown course detail says "Ask the college". Record where a fact came from in `docs/content.md`.

Pages read this through `requireSite()` in `lib/content.ts`. Fields are described once, in `backend/src/content/content.schema.ts`; the staff forms are built from that. To add a field, add it there, in `content.initial.ts`, in `lib/types.ts` and to a part in `lib/website-parts.ts`, and mark the element that shows it with `edit('section.field')` so it can be clicked in the preview. Pages are drawn by `components/views`, which the site and the preview share. Do not put pictures or college text in this folder.

## Production

1. Set `SITE_URL` to the public HTTPS address **before** `npm run build`, and `API_INTERNAL_URL` to the private API address before `npm start`.
2. In the backend, set `NODE_ENV=production` and `ALLOWED_ORIGINS` to that same public address.
3. Put a web server with HTTPS (Nginx, Caddy or IIS) in front of port 3000. It must append or replace `X-Forwarded-For` with the visitor's address; keep `TRUST_PROXY_HOPS=1`. Without it, visitors could dodge the rate limits by inventing an address.
4. Allow request bodies of at least 6 MB for photo uploads.

Keep ports 4000 and 3306 closed to the internet.

## Documents

- `docs/content.md`: every published fact, its source, and what the college still needs to confirm
- `docs/migration.md`: what the old site did and what happened to each part
- `docs/screenshots/`: before and after, using demo content only
