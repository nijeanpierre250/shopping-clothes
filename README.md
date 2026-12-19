# Rut Brand

A responsive fashion storefront for Rut Brand, inspired by Kigali and designed to showcase clothing, outerwear, and sneakers.

## Getting started

Install dependencies and start the local development server:

```sh
npm install
npm run dev
```

Vite prints the local URL when the server is ready.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run Oxlint on the project. |

## Storefront features

- Responsive Rut Brand homepage, navigation, collection highlights, and footer.
- Expanded fashion and sneaker catalog with category filters, search, sample prices, and size/color selectors.
- Frontend wishlist with a saved-items drawer, item removal, and add-to-bag actions.
- Frontend shopping bag with size/color variants, quantity controls, and a subtotal.
- High-resolution fashion photography loaded from the Unsplash image CDN, plus the Rut Brand emblem from `src/assets/`.

## Project structure

- `src/Components/Header.jsx` — navigation, category links, search, wishlist, and shopping bag controls.
- `src/Components/Pages/Home.jsx` — homepage content, sample catalog, wishlist, and bag interactions.
- `src/App.css` — storefront and responsive component styles.
- `src/index.css` — global styles and focus states.
- `src/assets/` — supplied brand emblem.
- `public/favicon.svg` — Rut Brand favicon.

## Backend status

This project currently contains the frontend only. Product data and prices are sample values in `Home.jsx`; wishlist and bag state are kept in the browser session and reset on refresh. Checkout, payment, accounts, product inventory, and persistent saved items are not connected to a backend yet.