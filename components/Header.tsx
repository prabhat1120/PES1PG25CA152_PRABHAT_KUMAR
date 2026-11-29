"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function Header() {
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/products" aria-label="Everyday Store home">
          <span className="brand-mark">E</span>
          <span>everyday<span className="brand-light">store</span></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/products">Store</Link>
          <Link href="/cart" className="cart-nav">
            Cart <span className="cart-count">{itemCount}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
