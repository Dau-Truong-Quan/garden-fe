# Verdant — A Garden Journal

A full-fledged Angular 17 frontend for a personal garden showcase site. Standalone
components, signals, lazy-loaded routes, reactive forms, custom design system, and
a hand-drawn botanical visual identity.

> _"A small garden, kept slowly, and written down."_

---

## Quickstart

```bash
npm install
npm start          # dev server on http://localhost:4200
npm run build      # production build → dist/verdant-garden
```

Tested with **Node 18+** and **Angular 17.3**.

### Try the login

Auth is mocked (no backend). Anything that **looks like** valid credentials works:

- Any plausible email (`hello@verdant.garden`)
- Any password of **6+ characters**

After signing in you're sent to `/dashboard`, which is route-guarded.

---

## What's inside

### Pages
- **Home** (`/`) — editorial landing page with hero, intro, featured plants, today's stand, services band, four-season band, journal preview, CTA
- **Stand** (`/shop`) — what\'s for sale at the garden gate today: fruit, veg, herbs, preserves, cut flowers, seedlings. Filter by category, see what\'s "picked this morning", like and comment on each item.
- **Services** (`/services`) — vegetarian cooking at your table, weekly harvest boxes, kitchen workshops, garden consulting. Each offering has highlights, pricing-from, and one-click enquiry into the contact form.
- **Plants** (`/plants`) — searchable, filterable catalogue of every plant in the garden
- **Gallery** (`/gallery`) — masonry-style image grid with seasonal filter and lightbox modal
- **Journal** (`/journal`) — field notes index + reading view with prev/next nav, drop caps, season filter, plus likes and comments on each entry
- **About** (`/about`) — three-chapter story, stats band, principles, portrait illustration
- **Contact** (`/contact`) — "send a letter" reactive form with topic chips, validation, success state
- **Login** (`/login`) — split-screen art panel + form, social buttons, remember-me, returnUrl handling
- **Register** (`/register`) — mirror of login with live password-strength meter
- **Dashboard** (`/dashboard`, _auth-guarded_) — todo list, favourite plants, recent journal, stats grid, season clock SVG, quick links, mock weather

### Likes & comments
Every journal entry, shop item, and service has a likes counter and a comments thread. **No sign-in required** — strangers can leave their name and a note, and tap the heart to like. State persists in `localStorage` (keys `verdant.likes.v1`, `verdant.myLikes.v1`, `verdant.comments.v1`) so likes and notes survive a page refresh. Swap the persistence in [garden-data.service.ts](src/app/core/services/garden-data.service.ts) for HTTP calls when you wire up a real backend.

### Multilingual (English + Vietnamese)
Full bilingual support across every page. The language toggle (`EN | VI`) sits in the header — click and the whole site re-renders in the other language, including the `<html lang>` attribute and date formats. Choice persists in `localStorage` (`verdant.locale.v1`) and seeds from the browser's `navigator.language` on first visit.

How it works:
- **UI strings** — a single dictionary at [`src/app/core/i18n/strings.ts`](src/app/core/i18n/strings.ts) with ~300 keys per locale. Templates use the `| t` pipe (e.g. `{{ 'nav.home' | t }}`); methods that build dynamic strings use `tr.t('key', { name: 'Anna' })`.
- **Content (plants, journal, shop, services, gallery)** — model interfaces have optional `*Vi` fields (`titleVi`, `descriptionVi`, `commonNameVi`, …). Templates use `| loc : 'fieldName'` which falls back to English if a Vietnamese version is missing. Long-form prose like journal entry bodies and plant stories are translated; tags stay in English.
- **Dates** — `tr.formatDate()` uses `vi-VN` or `en-GB` based on the active locale.
- **Adding a third language** — extend the `Locale` type and `LOCALES` array in [`strings.ts`](src/app/core/i18n/strings.ts), add a third dictionary, and the language switcher picks it up automatically.

### Design system
- CSS custom-property palette (deep moss, cream, terracotta, ochre, plum)
- Typography: **Cormorant Garamond** (display), **Outfit** (body), **Caveat** (handwritten accents)
- SVG fractal-noise grain overlay on body
- Bespoke hand-drawn SVG botanical illustrations (rose, lavender, maple, thyme, philodendron, foxglove, hosta, tomato, echeveria) reused across the whole site
- Custom buttons with sliding-fill hover, animated scroll indicator, custom checkboxes, field-only-bottom-border inputs
- Reduced-motion support throughout

### Architecture
- **Standalone components** — no NgModules
- **Signals + computed** for state (auth, dashboard, gallery)
- **Lazy-loaded routes** with title strategy
- **Reactive forms** with cross-field validators (login, register, contact)
- **Auth service** with localStorage persistence, route guard with returnUrl
- **Mock data service** with 9 plants, 4 journal entries, 9 gallery images, 8 shop items, 5 services, plus seeded likes and comments

---

## Project structure

```
src/
├── app/
│   ├── core/
│   │   ├── guards/auth.guard.ts
│   │   ├── models/{user,plant}.model.ts
│   │   └── services/{auth,garden-data}.service.ts
│   ├── features/
│   │   ├── auth/{login,register}/
│   │   ├── home/
│   │   ├── plants/
│   │   ├── gallery/
│   │   ├── journal/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── shop/
│   │   ├── services/
│   │   └── dashboard/
│   ├── layout/{header,footer}/
│   ├── shared/components/
│   │   ├── botanical-illustration.component.ts
│   │   └── comments-likes.component.ts
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── styles.scss     ← global design tokens & utilities
├── index.html
└── main.ts
```

---

## Notes

- The dashboard's _favourites_ and _todos_ are in-memory only (signals). Hook them
  up to a real backend by replacing the `signal()` initialisers with HTTP calls.
- Gallery "photos" are SVG placeholders coloured from each image's palette — swap
  for real `<img>` tags when you have photographs.
- The portrait on the About page is an illustration, not a real photo.
- All quoted gardener voice is fictional; replace with your own.

Plant something today. Even a small one.
