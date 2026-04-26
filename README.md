# Paradise Nursery 🌿

Paradise Nursery is a React + Redux shopping application for browsing and
purchasing houseplants. It is the final project for the IBM **Developing
Front-End Apps with React** course on Coursera.

## Features

- **Landing page** with a full-screen background image, company description,
  brand name, and a **Get Started** button that links to the product page.
- **Product listing page** with **9 unique houseplants** organized into
  **3 categories** (Air Purifying Plants, Low-Maintenance Succulents,
  Tropical Greenery). Each plant card shows a thumbnail, name, price and an
  **Add to Cart** button that disables itself once the plant is in the cart.
- **Shared header / navbar** rendered on the Plants and Cart pages with
  navigation links to Home, Plants and Cart, plus a cart icon that
  dynamically shows the total number of items in the cart.
- **Cart page** that lists every plant in the cart with thumbnail, name and
  unit price. Each item includes increment/decrement controls and a delete
  button. The cart shows the total number of plants, the total cost,
  a **Continue Shopping** link to the product page, and a **Checkout**
  button that displays a "Coming Soon" message.

## Tech Stack

- React 18 + Vite
- Redux Toolkit + React-Redux
- React Router v6 (HashRouter — works on GitHub Pages out of the box)

## Project Structure

```
src/
├── App.jsx          # Routes + Landing page (company name + Get Started)
├── App.css          # Landing page background image + global styles
├── AboutUs.jsx      # Company description paragraphs
├── Header.jsx       # Shared header with cart count and nav links
├── ProductList.jsx  # Product listing page (3 categories, 9 plants)
├── CartItem.jsx     # Cart page (qty controls, delete, checkout)
├── CartSlice.jsx    # Redux slice for the cart
├── store.js         # Redux store
├── main.jsx         # App bootstrap
└── index.css        # Reset + base styles
```

## Getting Started

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually <http://localhost:5173/>).

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Push this repository to GitHub (e.g.
   `https://github.com/<your-username>/paradise-nursery`).
2. Update the `homepage` field in `package.json` and the `base` option in
   `vite.config.js` to match your repository name.
3. Run:

   ```bash
   npm run deploy
   ```

   This will build the app and publish the `dist/` folder to the
   `gh-pages` branch using the `gh-pages` package.

4. In your repository's **Settings → Pages**, choose the `gh-pages` branch
   as the source. Your app will be available at
   `https://<your-username>.github.io/paradise-nursery/`.

## Scoring Map (Coursera Rubric)

| Requirement | File |
| --- | --- |
| README with project info | `README.md` |
| Company info | `src/AboutUs.jsx` |
| Background image CSS | `src/App.css` |
| Landing page (name + Get Started) | `src/App.jsx` |
| Redux cart slice | `src/CartSlice.jsx` |
| Product listing page | `src/ProductList.jsx` |
| Cart page | `src/CartItem.jsx` |
