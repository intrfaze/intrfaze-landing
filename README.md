# Mattis Studio

Marketing site built with Next.js 16, React 19 and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | Does |
| --- | --- |
| `npm run build` | Production build |
| `npm start` | Serves the build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generates route types, then runs TypeScript |
| `npm test` | Contact validation and rate-limit tests |

## Configure

Copy `.env.example` to `.env.local`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin for canonical URLs, the sitemap and social cards. Set it before building. |
| `CONTACT_WEBHOOK_URL` | Receives contact messages as a JSON `POST`. Without it the form asks visitors to email instead. |

## Change content

All copy is in `src/content/`. Colours, type and breakpoints are in `src/styles/tokens.css`. See [docs/design-spec.md](docs/design-spec.md) for measurements, routes and the reasons behind the structure.

## Before launch

- [ ] Replace the photos in `public/images/`. They are crops of the reference screenshots and need licensed originals.
- [ ] Confirm you hold a licence for the MATTIS design, name and logo.
- [ ] Replace the sample content: services 02–05, FAQ answers 02–04, testimonials 2–3, project summaries and the article texts.
- [ ] Have a lawyer review the draft privacy policy and terms.
- [ ] Review the "Built in Framer" and "Created by" credits in `src/content/site.ts`.
- [ ] Add social profile URLs in `src/content/site.ts`.
- [ ] Move the rate limit in `src/features/contact/rate-limit.ts` to a shared store if you run more than one instance, and make sure your host sets `x-forwarded-for` itself.
