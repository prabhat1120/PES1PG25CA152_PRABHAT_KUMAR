"use client";

import { useEffect, useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/lib/products";

export default function ProductsBrowser() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        const response = await fetch("/api/products");
        if (!response.ok) throw new Error("The product service could not be reached.");
        const data = (await response.json()) as Product[];
        if (active) setProducts(data);
      } catch {
        if (active) setError("Products could not be loaded. Please refresh and try again.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return products;
    return products.filter((product) =>
      `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(term)
    );
  }, [products, search]);

  return (
    <>
      <section className="catalog-toolbar">
        <div>
          <p className="eyebrow">THE EVERYDAY EDIT</p>
          <h2>Find your next favourite.</h2>
          <p className="muted">Useful things, thoughtfully picked for everyday life.</p>
        </div>
        <label className="search-box">
          <span className="sr-only">Search products</span>
          <span aria-hidden="true">⌕</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
          />
        </label>
      </section>

      {loading && <p className="status-message">Loading products…</p>}
      {error && <div className="error-message" role="alert">{error}</div>}
      {!loading && !error && filteredProducts.length === 0 && (
        <div className="empty-state">
          <h3>No products found</h3>
          <p>Try another search term.</p>
        </div>
      )}
      {!loading && !error && filteredProducts.length > 0 && (
        <section className="product-grid" aria-label="Product catalogue">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}
    </>
  );
}
