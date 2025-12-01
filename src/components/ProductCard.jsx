import { Link } from "react-router-dom";

function RatingStars({ rate = 0, count = 0 }) {
  const full = Math.floor(rate);
  const half = rate - full >= 0.5;
  return (
    <div className="rating">
      {Array.from({ length: full }).map((_, i) => <span key={i}>★</span>)}
      {half && <span>☆</span>}
      <span className="rating-count"> ({count})</span>
    </div>
  );
}

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="card product-card enhanced">
      <div className="card-media">
        <img src={product.image} alt={product.title} className="card-img" />
        {product.rating?.rate >= 4.5 && <div className="badge">Top</div>}
        <div className="price-chip">₹{Math.round(product.price)}</div>
      </div>

      <div className="card-body">
        <h3 className="product-title" title={product.title}>
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h3>

        <div className="text-muted small">{product.category}</div>

        <p className="product-desc">
          {product.description.length > 100 ? product.description.slice(0, 100) + "…" : product.description}
        </p>

        <div className="card-footer">
          <RatingStars rate={product.rating?.rate} count={product.rating?.count} />
          <div className="actions">
            <button className="btn-outline" onClick={() => window.location.href = `/product/${product.id}`}>View</button>
            <button className="btn-primary" onClick={() => onAdd(product)}>Add</button>
          </div>
        </div>
      </div>
    </div>
  );
}
