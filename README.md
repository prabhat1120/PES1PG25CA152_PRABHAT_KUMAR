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

## Manual verification checklist

- [ ] Open `/products` and confirm the product catalogue loads.
- [ ] Search for "watch" and confirm matching products remain visible.
- [ ] Open a product card and confirm its matching detail page loads.
- [ ] Open `/products/unknown` and confirm the not-found message appears.
- [ ] Add one product twice and confirm cart count becomes 2.
- [ ] Open `/cart`, increase and decrease quantity, and confirm subtotal changes.
- [ ] Remove an item and confirm it disappears.
- [ ] Refresh the page and confirm cart contents persist in the same browser.
- [ ] Open `/checkout` and confirm item quantities and total match the cart.
- [ ] Empty the cart and confirm the empty-cart message appears.
- [ ] Test on a narrow/mobile browser width.
- [ ] Open `/api/products` and confirm JSON product data is returned.

## Deployment to Vercel

1. Create a GitHub repository named `srn-name` (replace with your required student naming convention).
2. Commit and push this project to GitHub.
3. Sign in to Vercel and import the GitHub repository.
4. Keep the detected Next.js framework settings.
5. This demo does not require environment variables or a production database.
6. Deploy the project and open the production URL.
7. Test `/products`, a product detail page, `/cart`, `/checkout` and `/api/products` on the production URL.

Never commit `.env` files, passwords, API keys, private tokens or real student/customer data.

## Important scope note

The assignment asks for a checkout summary and explicitly says not to integrate real payment processing. The "Place demo order" button only demonstrates the completed checkout flow; it does not charge money or create a real order. Product records are synthetic sample data.
