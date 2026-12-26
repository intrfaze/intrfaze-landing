# Design specification

How the references were read, and how the code maps to them.

- **Measured** values come from the pixels of the references.
- **Inferred** values have no reference. They are marked as such.

| Reference | Image size | Viewport it shows |
| --- | --- | --- |
| Desktop | 1500 × 12306 | 1500 px wide, scale 1 |
| Mobile | 780 × 24514 | 430 × 932, scale 1.8175 |
| Portfolio scroll | 9 screenshots, about 1900 × 867 | 1520 × 694, scale 1.25 |

The mobile scale was found from the floating menu button, which repeats every 1693.5 image px (932 × 1.817). The repeated button and the duplicated bands inside some photos are scroll-capture artefacts, not design.

## 1. Desktop analysis

- Gutter 30 px. Four 357 px columns with 4 px gaps. A 1 px rule runs down the centre at x = 749.
- Most sections split on the centre rule: a right-aligned heading on the left half, content on the right half, or the reverse.
- At several joins the right half of the next section steps up 30 px over the previous one (the "notch").
- The header sits over the hero. It is not sticky in the reference.

## 2. Mobile analysis

- Gutter 20 px, one column, notch 20 px.
- Navigation collapses into a 48 px floating button, centred 20 px above the bottom edge.
- Pricing becomes tabs showing one plan at a time, with "?" help beside two features.
- The portfolio slides are 800 px tall. On desktop each fills the viewport.

### Hero backdrop

The hero backdrop is drawn live with WebGL 2 (`hero-scene.tsx`), not played from a video file. Its ridges, light and character grid were measured from a reference clip and smoothed; the measurements are in `hero-scene-data.ts`. Colours are read from the Black, Forest, Signal and Mint tokens when the page loads. It holds still for reduced motion and rests while off screen. A still of its first frame (`hero-scene.webp`) paints with the page, and stays wherever WebGL 2 is missing. Capture a new still at 1920 × 1080 after changing the scene or its colour tokens.

## 3. Desktop compared with mobile

| Area | Desktop | Mobile |
| --- | --- | --- |
| Hero | 880 px, frame 717 × 418, slots and local time visible | 710 px, frame 390 × 403, slots and time hidden |
| Header | Logo, tagline, four links, button | Logo and button |
| Strategy | Four areas across two halves | Heading, then image beside the "12+" figure, then text |
| Portfolio | Three slides, one viewport each | Three slides, 800 px each |
| Services | Two text columns, climber photo | One narrow column, portrait photo |
| Pricing | Table with three plans | Tabs and one plan |
| News | Four columns | One column |
| Contact | Card left, form right | Form first, then card |
| Footer | Instagram link visible | Instagram link visible |

The references disagree on content: phone, email, prices, statistics, dates and one post title. The site uses the **desktop** values everywhere, because showing different facts by screen size would be a defect. The one exception is the first FAQ answer. Its desktop text is about billing and does not answer the question, so the mobile text is used.

Typos in the references were corrected: "05 FAB 2026", "Nbehavioral" and "Matter Studio".

## 4. Design tokens

All tokens live in `src/styles/tokens.css`.

| Colour | Value | Used for |
| --- | --- | --- |
| ember | `#ff4400` | Accent, orange sections |
| ink | `#090909` | Text, dark sections |
| night | `#121212` desktop, `#0b0b0b` mobile | Pricing, contact, footer |
| paper | `#e9e9e9` | Light sections |
| mist | `#f7f7f7` | Client stories on desktop |
| on-dark-muted | `#a3a3a3` | Secondary text on dark |
| on-light-muted | `#5f5f5f` | Secondary text on light |
| on-ember-muted | `#ffc7b0` | Secondary text on orange |

Breakpoints are 810 px and 1200 px. They are **inferred**: they match common site-builder defaults.

## 5. Typography

Geist, weight 500 for text and 600 for headings. The family was confirmed by matching rendered line widths against the references.

| Token | Desktop | Mobile | Line height |
| --- | --- | --- | --- |
| hero | 160 | 98 | 1 |
| display | 92 | 52 | 0.815 |
| figure | 64 | 42 | 1 |
| stat | 58 | 42 | 1 |
| lead | 32 | 22 | 1.1 |
| phone | 26 | 22 | 1.2 |
| title | 20 | 20 | 1.2 |
| answer | 20 | 18 | 1.2 |
| card | 16 | 16 | 1.2 |
| body | 14 | 14 | 1.29 |
| note | 13 | 13 | 1.22 |
| label | 12 | 12 | 1.17 / 1.2 |
| micro | 11 | 11 | 1.2 |

Tablet sizes are **inferred**.

## 6. Component hierarchy

```
RootLayout
├─ SiteHeader ─ Logo, ButtonLink
├─ main
│  └─ HomePage
│     ├─ Hero ─ Avatar, Signature, LocalTime*
│     ├─ Strategy · Showreel · Portfolio · Reputation
│     ├─ Services · Results · Faq
│     ├─ Philosophy ─ Signature, Byline
│     ├─ Pricing* ─ PlanTabs, FeatureHint, ButtonLink
│     ├─ Testimonials* · ClientStrip
│     ├─ News ─ PostCard
│     └─ ContactSection ─ DirectorCard, ContactForm*, ContactDetails
├─ SiteFooter
└─ MobileMenu*
```

`*` marks client components. Everything else renders on the server. The two error boundaries are also client components, as Next.js requires.

## 7. Parent–child mapping of shared parts

| Shared part | Used by |
| --- | --- |
| `Section` (tone, centre rule, notch) | Home sections, contact, status screens, inner pages |
| `DisplayHeading` | Sections and page intros |
| `ButtonLink` | Header, FAQ, pricing, news, status screens |
| `StatusScreen` | 401, 403, 404, 500 |
| `PageIntro` | Works, blog, about and legal pages |
| `ContactSection` | Home, works, blog, about and contact pages |

## 8. Section measurements

Heights in CSS px. "Built" is the production build captured at the reference viewport.

| Section | Desktop ref | Built | Mobile ref | Built |
| --- | --- | --- | --- | --- |
| Hero | 880 | 880 | 710 | 710 |
| Strategy | 870 | 870 | 675 | 675 |
| Showreel | 775 | 775 | 590 | 590 |
| Portfolio | 3 × viewport | 3 × viewport | 2401 | 2400 |
| Reputation | 924 | 924 | 731 | 732 |
| Services | 1290 | 1292 | 945 | 943 |
| Results | 822 | 822 | 873 | 873 |
| FAQ | 747 | 747 | 567 | 565 |
| Quote and pricing | 1526 | 1526 | 1170 | 1168 |
| Client stories | 1132 | 1132 | 918 | 917 |
| Client strip | 150 | 150 | 117 | 117 |
| News | 1019 | 1019 | 2276 | 2277 |
| Contact and footer | 1220 | 1220 | 1515 | 1589 |

The full-page desktop capture shows only one portfolio slide, because pinned content does not survive a stitched screenshot. The scroll screenshots show all three.

The mobile footer is taller on purpose. In the reference the floating menu button covers "Terms of Service" at the end of the page. Extra padding keeps the link reachable.

### Portfolio scroll effect

Each project is a window that scrolls past content standing still behind it. The card, caption, scrolling title and labels stay fixed on screen. Only the slide's edge and its backdrop move, so each project wipes over the previous one and cuts the title mid-letter. The sections before and after uncover and cover the slides in the same way.

Between two screenshots the edge and the backdrop both moved 502 px while the card moved 0 to 2 px.

| Part | Value on desktop |
| --- | --- |
| Card | 960 px wide, up to 580 px tall, never taller than the viewport less 143 px |
| Card position | Centred, then 25 px up |
| Title | 100 px, centred on the viewport, behind the card |
| Backdrop | Same photo at 60% brightness, blurred 10 px. Nomad Stays is not blurred |
| Grain | Over everything in the slide, pattern changes about 10 times a second (speed **inferred**) |

The card keeps its 960 px width on screens wider than 1520 px. That is **inferred**. Mobile motion is **inferred** too, since the scroll screenshots are desktop only.

Slides, numbers and links come from `src/content/works.ts`. Adding a project there adds a slide.

In the original, Nomad Stays is a video. The site shows a still frame.

## 9. Route map

| Route | Renders | Status |
| --- | --- | --- |
| `/` | Home | 200 |
| `/works` | Project list | 200 |
| `/works/:slug` | Project; unknown slug → 404 screen | 200 / 404 |
| `/blog` | Article list | 200 |
| `/blog/:slug` | Article; unknown slug → 404 screen | 200 / 404 |
| `/about` | About | 200 |
| `/contact` | Contact; `?plan=` preselects a plan, unknown values are ignored | 200 |
| `/privacy-policy`, `/terms-of-service` | Legal drafts | 200 |
| `/news`, `/privacy`, `/terms` | Permanent redirects | 308 |
| `/api/contact` | `POST` only | see below |
| `/robots.txt`, `/sitemap.xml`, `/opengraph-image` | Metadata | 200 |
| Anything else, including the footer's `/404` link | 404 screen | 404 |

Header, menu and footer links come from labels visible in the references. The article and project detail pages are the targets of the cards. `/news`, `/privacy` and `/terms` are convenience redirects.

### Contact API statuses

| Status | When |
| --- | --- |
| 200 | Message delivered |
| 400 | Body is not a JSON object |
| 405 | Any method except `POST` |
| 413 / 415 | Body too large / not JSON |
| 422 | Field errors, returned per field |
| 429 | More than 5 messages in 10 minutes, with `Retry-After` |
| 502 / 504 | Webhook failed / timed out |
| 503 | No webhook configured |

401 and 403 screens exist, but no route triggers them because the site has no accounts. 409 is not used because nothing can conflict.

## 10. Architecture audit

The repository was an untouched `create-next-app` scaffold: Next.js 16.5.3, React 19.3.1, Tailwind CSS 4.3.3, TypeScript strict, no tests and no existing components. Nothing had to be preserved except `AGENTS.md` and the framework flags in `next.config.ts`.

## 11. File structure

```
src/
  app/          Routes, metadata files, error screens, API
  components/
    layout/     Header, menu, footer, page intro
    ui/         Reusable parts with no business content
  features/     home, pricing, blog, works, contact
  content/      All copy and data, typed
  lib/          Routes, SEO, dates, class names
  styles/       Design tokens
  proxy.ts      404 status for unknown slugs
tests/          Contact validation and rate limit
```

## 12. Implementation strategy

| Decision | Why |
| --- | --- |
| Tokens change at breakpoints; components do not | One place to tune type and spacing per layout |
| One DOM for both layouts | No duplicated content to keep in sync or read twice |
| Copy in `content/`, not in components | Text can change, or move to a CMS, without touching layout |
| Native `<details>` and `<dialog>` | Keyboard support, focus trapping and Escape without a library |
| `proxy.ts` checks slugs | With Cache Components a page's `notFound()` runs after a 200 is sent |
| One validator for the form and the API | The two cannot drift apart |
| Portfolio pinning uses `position: sticky` inside a clipped slide | The browser keeps content still while scrolling, with no script to lag behind |
| Portfolio card photos load early, at low priority | Lazy loading does not start while the slide clips its card, so photos would appear mid-wipe |
| Lenis eases the wheel on GSAP's ticker; touch stays native | One frame loop, so scroll-linked motion never trails the scroll |
| Each scroll effect is a small client wrapper in `components/motion` | Sections stay server-rendered, and effects clean up when a page is hidden |
