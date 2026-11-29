import CartView from "@/components/CartView";

export default function CartPage() {
  return (
    <div className="page-shell inner-page">
      <p className="eyebrow">YOUR SELECTION</p>
      <h1 className="page-title">Shopping cart</h1>
      <CartView />
    </div>
  );
}
