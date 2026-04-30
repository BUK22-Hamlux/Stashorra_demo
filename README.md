# Stashorra Frontend Testing Task to do

This is my submission for the Stashorra frontend practical task. The goal was to build a product listing interface that simulates real-world frontend behavior — loading states, error handling, and basic cart interaction.

---

## What I Built

The app displays a list of pre-owned tech products pulled from a simulated API. Here's everything that's in it:

- **Product listing page** with a grid of product cards
- **Loading state** — skeleton cards with a shimmer animation while the data is loading
- **Error state** — if the simulated API fails (15% random chance), the user sees a clear message and a "Try again" button that re-fetches the data
- **Search** — a search input above the grid that filters products by name as you type. It uses debouncing (300ms) so it doesn't filter on every single keystroke
- **Price filter** — sidebar with radio buttons to filter by price range
- **Sort** — dropdown to sort by price ascending or descending
- **Add to Cart** — each product card has an add to cart button. The cart count in the navbar updates immediately. No backend — all local state
- **Cart drawer** — slides in from the right, shows items, lets you increase/decrease quantity or remove items, shows order summary
- **Product detail page** — clicking a product card takes you to a detail page with the full specs, description, warranty info, and an add to cart button
- **Accessibility** — aria labels on interactive elements, keyboard support (Escape closes the cart), focus management
  **Toast notifications:** `react-hot-toast` supports a `toast.custom()` method that lets
  you pass in your own component instead of using the default style. I created a
  `CartToast` component that takes the toast instance, a type (add/remove/increase/decrease),
  and a message. Each type gets its own icon and background color. The animation (fade in/out) is handled using the
  `t.visible` flag that react-hot-toast passes into the custom component automatically.

---

## Tech Stack

- React 19
- React Router v7
- Tailwind CSS v4
- Lucide React (icons)
- React Hot Toast (cart notifications)
- Vite

---

## How to Run

```bash
npm install
npm run dev
```

That's it. Open `http://localhost:5173` in your browser.

---

## Approach and Assumptions

**API simulation:** I kept the API layer in `src/api/products.js` and the service layer in `src/services/productService.js`. The idea is that when a real backend is ready, you only need to swap out the `fetchProductsAPI` function — everything else stays the same.

**Error handling:** The simulated API has a 15% failure rate. I did this on purpose so the error state is actually testable without having to break anything manually. Just refresh a few times and you'll see it.

**Cart error handling:** Cart actions (add, remove, increase, decrease) are all run
through a `cartService.js` that simulates a real async operation with a 10% random
failure rate. If an action fails, the cart state is left unchanged and the user sees
an error toast instead.

**Search with debounce:** The search input is wired to a `useDebounce` hook that waits 300ms after the user stops typing before filtering. This is important for performance — you don't want to run a filter on every single keypress, especially once this hits a real API.

**Product data:** I added extra fields to the sample data (category, condition, warranty, specs, description) to make the product detail page meaningful. The three products from the task spec are still there, just with more information.

**Image URLs:** The task provided `via.placeholder.com` links but that service is
currently down, so I switched to `placehold.co` and added each product name as a
text query parameter so the placeholders are at least descriptive.

**Cart state:** The cart lives in React context. It resets on page refresh — that's expected for this task since there's no backend. In production you'd persist this to localStorage or a server.

**No heavy UI libraries:** I used only Tailwind for styling and Lucide for icons, as instructed. No component libraries.

---

## Folder Structure

```
src/
├── api/           #product api data
├── components/
│   ├── Cart/      # cart drawer, items, footer
│   ├── layout/    # navbar, footer, page layout
│   ├── product/   # product card, skeleton, filter sidebar
│   └── ui/        # reusable button, overlay, search, scroll-to-top
├── context/       # cart context and provider
├── hooks/         # useDebounce
├── pages/         # ProductPage, ProductDetailPage
├── services/      # productService (sits between API and UI)
└── util/          # formatCurrency
```

---

## If I Had More Time

- Add proper image handling (the placeholder images are a stand-in)
- Persist cart state to localStorage
- Add product categories as a filter option alongside price, brand and condition
- Write unit tests for the cart logic and the filter/search functions
- Handle the "Highest Rated" sort option once products have ratings

---

Built by Lukman (Hamlux)
