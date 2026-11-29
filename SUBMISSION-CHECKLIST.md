# PESU Submission Checklist

- [ ] GitHub repository link (repository naming convention: `srn-name`)
- [ ] Screenshot of product catalogue
- [ ] Screenshot of product detail page
- [ ] Screenshot of cart with at least two items
- [ ] Screenshot of checkout summary
- [ ] Test evidence for successful and unsuccessful scenarios
- [ ] Vercel production URL
- [ ] Confirm the production URL was opened and tested
- [ ] Short explanation of the 3 core concepts:
  1. Dynamic Routes — `app/products/[id]/page.tsx` reads the product ID from the URL.
  2. State Management — `CartProvider.tsx` shares cart data and actions using React Context.
  3. API Integration — `app/api/products/route.ts` returns catalogue data; the product browser fetches `/api/products`.

Do not claim deployment or tests are complete until you have personally run and verified them.
