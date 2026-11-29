"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);
}

export default function CartView() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="empty-state cart-empty">
        <div className="empty-icon">🛍️</div>
        <h2>Your cart is waiting</h2>
        <p>Add something you like and it will show up here.</p>
        <Link className="button" href="/products">Explore products</Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <section className="cart-items">
        {items.map(({ product, quantity }) => (
          <article className="cart-line" key={product.id}>
            <div className="cart-thumb">
              <Image src={product.image} alt={product.name} fill sizes="110px" />
            </div>
            <div className="cart-line-info">
              <p className="eyebrow">{product.category}</p>
              <h3>{product.name}</h3>
              <strong>{formatPrice(product.price)}</strong>
              <button className="text-button remove-button" onClick={() => removeFromCart(product.id)}>
                Remove
              </button>
            </div>
            <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
              <button
                aria-label="Decrease quantity"
                onClick={() => updateQuantity(product.id, quantity - 1)}
              >−</button>
              <span>{quantity}</span>
              <button
                aria-label="Increase quantity"
                onClick={() => updateQuantity(product.id, quantity + 1)}
              >+</button>
            </div>
            <strong className="line-total">{formatPrice(product.price * quantity)}</strong>
          </article>
        ))}
      </section>

      <aside className="summary-card">
        <h2>Order summary</h2>
        <div className="summary-row"><span>Items</span><span>{items.reduce((n, item) => n + item.quantity, 0)}</span></div>
        <div className="summary-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
        <div className="summary-row"><span>Delivery</span><span className="free-label">Free</span></div>
        <div className="summary-divider" />
        <div className="summary-row summary-total"><strong>Total</strong><strong>{formatPrice(subtotal)}</strong></div>
        <Link href="/checkout" className="button button-full">Continue to checkout</Link>
        <p className="fine-print">Demo checkout only. No payment will be collected.</p>
      </aside>
    </div>
  );
}
