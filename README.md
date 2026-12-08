# EstateHub

**Find Your Place. Live Your Dream.**
A responsive real-estate discovery frontend built with React and Vite.

> Demo project. All properties, prices, owners and testimonials are sample data. No backend or live listing service is connected.

## Run it

Needs [Node.js](https://nodejs.org) 20.19+ or 22.12+.

```bash
npm install
npm run dev          # http://localhost:5173
```

```bash
npm run build        # production build into dist/
npm run preview      # serve the build at http://localhost:4173
npm run check-images # confirm every photo URL loads (needs internet)
```

## Features

- Home: animated hero, search panel, categories, featured properties, popular locations, why-us, testimonials, footer
- 18 sample properties across Bangalore, Mysore, Hyderabad, Chennai, Pune and Mumbai
- Search by city, area or name with keyboard-friendly suggestions (also understands Bengaluru, Mysuru, Bombay, Madras)
- Filters: Buy / Rent / Commercial, BHK, minimum and maximum budget (validated), property type, clear all
- Sorting: featured, newest, price low/high, largest area
- Filters are stored in the URL, so a search can be bookmarked or shared
- Details page: gallery with lightbox, specifications, amenities, Google Maps link, share, similar properties
- Contact owner and Contact page forms with validation (nothing is sent)
- Wishlist saved in LocalStorage, with empty state and clear-all confirmation
- Framer Motion page transitions and scroll reveals, loading skeletons, toasts, mobile menu
- Respects the reduced-motion setting

## Folder structure

```
EstateHub/
├── docs/screenshots/
├── public/              favicon
├── scripts/             image URL checker
├── src/
│   ├── assets/          fallback illustration
│   ├── components/      reusable UI
│   ├── data/            sample properties, content, image IDs
│   ├── hooks/           wishlist, toast, filters, page helpers
│   ├── pages/           Home, Listings, PropertyDetails, Wishlist, Contact, NotFound
│   ├── utils/           formatting, search, validation
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json          SPA routing for Vercel
└── vite.config.js
```

## Images

Photos are linked from Unsplash and are representative stock imagery. Their links were **not verified** when the project was built. If one fails, a local illustration is shown instead. Run `npm run check-images`, and replace any failing ID in `src/data/images.js`.

## Notes

- Loading skeletons use a short artificial delay, since the data is local.
- On hosts other than Vercel, route all paths to `index.html` so deep links work.

## Screenshots

Captured with remote photos blocked, so they show the fallback illustration.

| Home | Listings |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Listings](docs/screenshots/listings.png) |

| Details | Wishlist |
|---|---|
| ![Details](docs/screenshots/details.png) | ![Wishlist](docs/screenshots/wishlist.png) |

| Mobile home | Mobile listings |
|---|---|
| ![Mobile home](docs/screenshots/mobile-home.png) | ![Mobile listings](docs/screenshots/mobile-listings.png) |
