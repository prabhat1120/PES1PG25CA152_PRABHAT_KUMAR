# Everyday Store — Next.js E-Commerce Project

A small student e-commerce store built with Next.js App Router, TypeScript and React Context.

## Included assignment requirements

- Product catalogue with synthetic sample products
- Product search
- Dynamic product detail route: `/products/[id]`
- Cart state management with React Context
- Add, remove and quantity update actions
- Cart count and subtotal update immediately
- Product API Route Handler: `/api/products`
- Loading, empty, not-found and API error states
- Checkout summary with calculated total
- No real payment processing or collection of payment information
- Responsive layout

## Technology

- Next.js 15 App Router
- React 19
- TypeScript
- CSS (responsive styling)
- React Context API for shared cart state
- Browser localStorage for demo cart persistence

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000

To create a production build:

```bash
npm run build
npm start
```

## Main file paths

```text
app/page.tsx
app/products/page.tsx
app/products/[id]/page.tsx
app/cart/page.tsx
app/checkout/page.tsx
app/api/products/route.ts
components/ProductCard.tsx
components/CartProvider.tsx
lib/products.ts
```

## How the application works

1. The products page calls `GET /api/products`.
2. The API Route Handler returns the synthetic catalogue from `lib/products.ts`.
3. Product cards link to `/products/p1`, `/products/p2`, etc. The `[id]` route reads the selected ID and finds the matching product from the API response.
4. `CartProvider` stores shared cart state. Product cards and product detail pages call `addToCart`.
5. The cart page reads the shared state and lets the user update quantity or remove an item.
6. The checkout page displays the selected products and calculates the subtotal/total.

