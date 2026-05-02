# ZAM Central — Demo Site

Single-page Next.js + Tailwind landing page for ZAM Central's short-stay
apartments. Built as a demo to send to the client.

## Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS
- lucide-react (icons)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Where to plug in the real Airbnb link

The "Book on Airbnb" button currently points to `#`. To wire it up, edit:

```
components/BookingCTA.tsx
```

and change the constant at the top of the file:

```ts
const AIRBNB_URL = "https://www.airbnb.co.uk/rooms/XXXXXX";
```

The Hero CTA also points to `#book` which scrolls down to that section.

## Other things you may want to swap before sending

- `app/layout.tsx` — page title / meta description
- `components/FeaturedProperty.tsx` — property name, beds, price, blurb
- `components/Reviews.tsx` — guest reviews (currently sample copy)
- `components/Footer.tsx` — contact email, social links
- Hero / property / gallery images — currently Unsplash placeholders. Drop the
  client's own photos into `public/` and point the `<img src>` paths there.

## Deploy

Push to GitHub and import into Vercel — zero config, deploys in under a minute.

```bash
git init
git add .
git commit -m "ZAM Central demo"
# create repo on GitHub, then:
git remote add origin <your-repo-url>
git push -u origin main
```

Then go to vercel.com → New Project → import the repo.
