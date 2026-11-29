"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);
}

export default function CheckoutView() {
  const { items, subtotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  if (placed) {
    return (
      <div className="empty-state">
        <div className="success-icon">✓</div>
        <p className="eyebrow">DEMO ORDER COMPLETE</p>
        <h2>Thank you for trying the store!</h2>
        <p>This is a demonstration checkout. No real payment or order has been created.</p>
        <Link href="/products" className="button">Back to store</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h2>Your cart is empty</h2>
        <p>Add products before opening the checkout summary.</p>
        <Link href="/products" className="button">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="checkout-layout">
      <section className="checkout-panel">
        <p className="eyebrow">FINAL STEP</p>
        <h2>Checkout summary</h2>
        <p className="muted">Review the items and quantities in your cart.</p>
        {items.map(({ product, quantity }) => (
          <div className="checkout-line" key={product.id}>
            <div>
              <strong>{product.name}</strong>
              <p className="muted">Quantity: {quantity}</p>
            </div>
            <strong>{formatPrice(product.price * quantity)}</strong>
          </div>
        ))}
        <div className="summary-divider" />
        <div className="summary-row summary-total">
          <strong>Subtotal / Total</strong>
          <strong>{formatPrice(subtotal)}</strong>
        </div>
        <p className="demo-notice">Demo only: this project does not process payments or collect personal/payment details.</p>
        <button className="button button-full" onClick={() => { clearCart(); setPlaced(true); }}>
          Place demo order
        </button>
        <Link href="/cart" className="back-link">← Return to cart</Link>
      </section>
    </div>
  );
}
