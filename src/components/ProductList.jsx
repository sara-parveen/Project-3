import { useEffect, useState } from "react";
import { fetchProducts, fetchCategories, fetchProductsByCategory } from "../api/fakeApi";
import ProductCard from "./ProductCard";
import { useCart } from "../CartContext";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    console.log("[ProductList] loading products...");
    Promise.all([fetchCategories(), fetchProducts()])
      .then(([categories, prods]) => {
        console.log("[ProductList] categories:", categories);
        console.log("[ProductList] products length:", prods && prods.length);
        if (!mounted) return;
        setCats(Array.isArray(categories) ? categories : []);
        setProducts(Array.isArray(prods) ? prods : []);
      })
      .catch((err) => {
        console.error("[ProductList] fetch error:", err);
        if (mounted) setError(err.message || "Failed to load products");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => (mounted = false);
  }, []);

  useEffect(() => {
    if (!category) return;
    let mounted = true;
    setLoading(true);
    setError(null);
    console.log("[ProductList] loading category:", category);
    fetchProductsByCategory(category)
      .then((prods) => {
        console.log("[ProductList] category products:", prods && prods.length);
        if (mounted) setProducts(Array.isArray(prods) ? prods : []);
      })
      .catch((err) => {
        console.error("[ProductList] category fetch error:", err);
        if (mounted) setError(err.message || "Failed to load category");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => (mounted = false);
  }, [category]);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(q.toLowerCase()) ||
    (p.category || "").toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "center", flexWrap: "wrap" }}>
        <input className="search-input" placeholder="Search products or category..." value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: 10, borderRadius: 10 }}>
          <option value="">All categories</option>
          {cats.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        {category && <button className="btn-outline" onClick={() => setCategory("")}>Clear</button>}
      </div>

      {loading ? (
        <div className="api-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card skeleton-card">
              <div className="skeleton-img" />
              <div className="skeleton-line short" />
              <div className="skeleton-line" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="card" style={{ color: "red" }}>
          <strong>Error:</strong> {error}
          <div style={{ marginTop: 8 }}>
            Try opening DevTools → Network to inspect the request to <code>fakestoreapi.com</code>.
          </div>
        </div>
      ) : (
        <div className="api-grid">
          {filtered.length === 0 && <div className="card">No products found.</div>}
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={(prod) => addToCart(prod, 1)} />
          ))}
        </div>
      )}
    </div>
  );
}
