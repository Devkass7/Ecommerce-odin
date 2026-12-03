import "../styles/Header.css";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav>
      <div>
        <Link to="/">ClearPath Enterprise</Link>
      </div>

      <div className="navlinks">
        <div className="home">
          <Link to="/">Home</Link>
        </div>
        <div className="product">
          <Link to="/products">Products</Link>
        </div>
        <div className="cart">
          <Link to="/products">Cart</Link>
        </div>
      </div>
    </nav>
  );
}
