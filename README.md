# littlenest — baby & kids store (UI only)

Front-end only. No backend yet: products are sample data, the cart lives in the browser (localStorage), and payment / pincode / tracking are UI mock-ups.

## Run

```
npm install
npm run dev
```

Open http://localhost:3000

## Pages

| URL | Page |
|---|---|
| `/` | Home |
| `/category/[slug]` | Category list (e.g. `/category/feeding`) |
| `/product/[slug]` | Product page (e.g. `/product/anti-colic-bottle-250`) |
| `/cart` | Cart & checkout |
| `/order/[id]` | Order placed & tracking |

## Where things are

- `src/lib/data.ts`: sample products and categories (swap for Supabase later)
- `src/lib/i18n.ts`: all text in English, Gujarati and Hindi
- `src/components/Providers.tsx`: language and cart state
- `src/components/Header.tsx`, `Footer.tsx`, `ui.tsx`: header, footer, product card, icons
- `public/art/*.svg`: illustrations used in place of product photos

Brand name, prices, offers and reviews are placeholders.
