import { Link } from "react-router-dom";
import { useCart } from "../CartContext";

export default function Nav() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <div className="brand"><Link to="/">ShopDemo</Link></div>
        <ul className="nav-links">
          <li><Link to="/">Products</Link></li>
          <li><Link to="/cart">Cart ({count})</Link></li>
        </ul>
      </div>
    </nav>
  );
}
