import { useCart } from "../CartContext";

export default function Cart() {
  const { items, removeFromCart, updateQty, total, clearCart } = useCart();

  if (items.length === 0) {
    return <div className="card">Your cart is empty.</div>;
  }

  return (
    <div>
      <h2>Your Cart</h2>
      <div className="cart-list">
        {items.map((it) => (
          <div key={it.product.id} className="card cart-item">
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <img src={it.product.image} alt={it.product.title} style={{ width: 90, height: 70, objectFit: "cover", borderRadius: 8 }} />
              <div>
                <div style={{ fontWeight: 600 }}>{it.product.title}</div>
                <div className="text-muted">₹{it.product.price}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input type="number" min="1" value={it.qty} onChange={(e) => updateQty(it.product.id, Math.max(1, Number(e.target.value)))} style={{ width: 60, padding: 6 }} />
              <button className="btn-outline" onClick={() => removeFromCart(it.product.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div className="text-muted">Total</div>
          <div style={{ fontSize: 20, fontWeight: 700 }}>₹{total}</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-outline" onClick={() => clearCart()}>Clear</button>
          <button className="btn-primary" onClick={() => alert("Checkout demo — not implemented")}>Checkout</button>
        </div>
      </div>
    </div>
  );
}
