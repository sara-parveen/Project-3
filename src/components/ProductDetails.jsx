import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProductById, fetchProducts } from "../api/fakeApi";
import { useCart } from "../CartContext";

function RatingStars({ rate = 0, count = 0 }) {
  const full = Math.floor(rate);
  const half = rate - full >= 0.5;
  return (
    <div className="rating large">
      {Array.from({ length: full }).map((_, i) => <span key={i}>★</span>)}
      {half && <span>☆</span>}
      <span className="rating-count"> ({count})</span>
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchProductById(id)
      .then((p) => { if (mounted) setProduct(p); })
      .catch(() => setProduct(null))
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, [id]);

  // small related products fetch (same category)
  useEffect(() => {
    if (!product) return;
    let mounted = true;
    fetchProducts()
      .then((all) => {
        if (!mounted) return;
        const rel = all.filter((x) => x.category === product.category && x.id !== product.id).slice(0, 4);
        setRelated(rel);
      })
      .catch(() => {})
    return () => (mounted = false);
  }, [product]);

  if (loading) return <div className="card">Loading...</div>;
  if (!product) return <div className="card">Product not found.</div>;

  return (
    <div>
      <div className="detail-top card detail-card">
        <div className="detail-grid">
          <div className="detail-media">
            <img src={product.image} alt={product.title} className="detail-img" />
          </div>

          <div>
            <h1 style={{ marginBottom: 6 }}>{product.title}</h1>
            <div className="text-muted">{product.category}</div>

            <div style={{ display: "flex", gap: 16, alignItems: "center", marginTop: 10 }}>
              <div className="price-large">₹{Math.round(product.price)}</div>
              <RatingStars rate={product.rating?.rate} count={product.rating?.count} />
            </div>

            <p style={{ marginTop: 12, lineHeight: 1.6 }}>{product.description}</p>

            <div style={{ marginTop: 14, display: "flex", gap: 10, alignItems: "center" }}>
              <label className="text-muted small">Qty</label>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                style={{ width: 80, padding: 8, borderRadius: 8, border: "1px solid #e6eef6" }}
              />
              <button className="btn-primary" onClick={() => addToCart(product, qty)}>Add to cart</button>
              <Link to="/cart" className="btn-outline">Go to cart</Link>
            </div>

            <div style={{ marginTop: 12 }}>
              <small className="text-muted">Rating: {product.rating?.rate} • {product.rating?.count} reviews</small>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <h3>Related products</h3>
          <div className="api-grid" style={{ marginTop: 10 }}>
            {related.map((p) => (
              <div key={p.id} className="card related-card">
                <img src={p.image} alt={p.title} style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 8 }} />
                <div style={{ padding: 10 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{p.title}</div>
                  <div className="text-muted">₹{Math.round(p.price)}</div>
                  <div style={{ marginTop: 8 }}>
                    <Link to={`/product/${p.id}`} className="btn-outline" style={{ marginRight: 8 }}>View</Link>
                    <button className="btn-primary" onClick={() => addToCart(p, 1)}>Add</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
