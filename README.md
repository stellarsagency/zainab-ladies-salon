# ZAINAB — Ladies Saloon · Ajman

A premium one-page salon website built as a client-ready demo. The design uses a cream, espresso and gold palette, Arabic typography, real editorial photography and scroll animations.

## Live demo (GitHub Pages)

**https://stellarsagency.github.io/zainab-ladies-salon/**

Deployed automatically from `main` via GitHub Actions. The workflow builds with the repository sub-path and publishes `dist` to GitHub Pages.

## Tech stack

- **React 19 + TypeScript + Vite 7**
- **Tailwind CSS 4**
- **Motion** (Framer Motion) for scroll and layout animation
- **Lenis** for smooth scrolling
- **Lucide** for icons
- **Three.js + R3F** are kept in the repo for optional future 3D work; they are not mounted on the live hero.
- Google Fonts: Cormorant Garamond, Jost, Amiri

## Run it

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

Production build:

```bash
npm run build
npm run preview
```

## Business content

All content is driven from **`src/data/site.ts`**. The current data was pulled from the salon's public Google Business profile and its posted offer cards:

- **Name:** Zainab Ladies Saloon
- **Category:** Beauty salon · women-owned
- **Address:** 6 Abdullah Ibn Aboud St, Al Rashidiya 3 — Ajman
- **Landmark:** Opposite Bukhari Restaurant Al Sawan, near Ajman One Towers
- **Google rating:** 4.6 from 238 reviews · 593 photos
- **Phone / WhatsApp:** 055 639 9912 / +971 55 639 9912
- **Hours:** 11 AM — 11 PM (Monday until 11:30 PM)
- **Accessibility:** Wheelchair-accessible seating

### Price list shown

From the salon's current in-salon offer cards:

| Treatment | AED |
| --- | ---: |
| Gold HydraFacial | 89 |
| Korean HydraFacial | 99 |
| Whitening HydraFacial | 150 |
| Signature Facial | 55 |
| Protein Treatment | 155 |
| Haircut + Blowdry | 55 |
| Blow Dry | 45 |
| Hair Colour | Ask us |
| Manicure + Nail Colour | 25 |
| Pedicure + Nail Colour | 35 |
| Full waxing package | 55 |
| Eyebrow + Upper Lip | 15 |
| Henna | Ask us |

Offer prices are from the salon's current posters and are marked in the UI as **"as posted / confirm on WhatsApp."** Update them if the client changes the offers.

### Images

Real images from the salon's Google profile were downloaded and optimised into `public/images`:

- `henna.webp` — hero and gallery
- `offers-national-day.webp` — National Day offer card
- `offers-hydrafacial.webp` — HydraFacial offer card
- `work-hair-*.webp` — real hair colour, haircut and salon photos
- `gallery` also uses the same real work images

The old placeholder images are still in `public/images` but are **not referenced** by the site.

## Booking

There is no backend. The booking form builds a pre-filled WhatsApp message and opens:

```text
https://wa.me/971556399912?text=...
```

To change the number or message, edit `SITE.whatsapp` and `SITE.phoneDial` in `src/data/site.ts`, and the message in `src/components/Booking.tsx` / `WhatsAppButton.tsx`.

## Reuse for another client

1. Update `src/data/site.ts` (brand, Arabic name, phone, hours, address, services, offers, gallery captions, reviews, highlights, nav).
2. Replace photos in `public/images`.
3. Update `index.html` title/description/OG image and `public/favicon.svg`.
4. Adjust colours/fonts in `src/index.css` under `@theme`.
5. For a different treatment focus, update `HydraFacial.tsx` and the booking options.

## Structure

```text
src/
  App.tsx
  data/site.ts             ← all client content
  components/
    Hero.tsx               ← hero (3D-free by design)
    GoldScene.tsx          ← optional Three.js sculpture, kept for future use
    Services.tsx           ← tabbed real price list
    HydraFacial.tsx        ← HydraFacial offer feature
    Offers.tsx             ← current offer cards + poster
    Gallery.tsx            ← lightbox gallery
    Highlights.tsx         ← review themes from Google
    Reviews.tsx            ← real review excerpts
    Booking.tsx            ← WhatsApp booking form
    Visit.tsx              ← address/hours/map
    ...
public/images/             ← real salon photos + offer cards
```

## Notes

- The demo uses the salon's real public contact details. Run through the booking flow carefully before sending it to the client; it opens a WhatsApp chat with the real number.
- The WhatsApp popup is blocked in some embedded previews. In a normal browser, the form opens `wa.me` in a new tab.
- The hero is intentionally 3D-free. The real henna photograph carries the visual; `GoldScene.tsx` remains available if a future 3D treatment is requested.

---

Demo experience crafted by **Stellars Digital**, 2026.
