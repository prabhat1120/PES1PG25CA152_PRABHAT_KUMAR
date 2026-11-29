"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import type { Product } from "@/lib/products";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);
}

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;
    async function loadProduct() {
      try {
        const response = await fetch("/api/products");
        if (!response.ok) throw new Error("Product API failed");
        const allProducts = (await response.json()) as Product[];
        const selected = allProducts.find((item) => item.id === id) ?? null;
        if (active) setProduct(selected);
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadProduct();
    return () => { active = false; };
  }, [id]);

  if (loading) return <div className="page-shell status-message">Loading product…</div>;
  if (error) return <div className="page-shell error-message">Unable to load product. Please try again.</div>;
  if (!product) {
    return (
      <div className="page-shell empty-state">
        <h2>Product not found</h2>
        <p>This product ID does not exist in the catalogue.</p>
        <Link className="button" href="/products">Back to store</Link>
      </div>
    );
  }

  return (
    <div className="page-shell detail-page">
      <Link href="/products" className="back-link">← Back to products</Link>
      <div className="detail-layout">
        <div className="detail-image">
          <Image src={product.image} alt={product.name} fill priority sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
        <section className="detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-description">{product.description}</p>
          <p className="stock-note"><span /> Sample product · Available in demo catalogue</p>
          <button className="button button-large" onClick={() => addToCart(product)}>Add to cart</button>
          <p className="fine-print">Prices and product information are synthetic sample data for this student project.</p>
        </section>
      </div>
    </div>
  );
}
