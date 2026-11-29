"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { useCart } from "@/components/CartProvider";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link href={`/products/${product.id}`} className="product-image-link">
        <div className="product-image-wrap">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 25vw"
            className="product-image"
          />
        </div>
      </Link>
      <div className="product-card-content">
        <p className="eyebrow">{product.category}</p>
        <Link href={`/products/${product.id}`} className="product-title">
          {product.name}
        </Link>
        <div className="product-card-bottom">
          <strong>{formatPrice(product.price)}</strong>
          <button className="button button-small" onClick={() => addToCart(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
