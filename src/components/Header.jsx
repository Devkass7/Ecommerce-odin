import "../styles/Header.css";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav>
      <div>
        <Link to="/">ClearPath Enterprise</Link>
      </div>

      <div>
        <div>
          <Link to="/products">Home</Link>
        </div>
        <div>
          <Link to="/products">Products</Link>
        </div>
        <div>
          <Link to="/products">Cart</Link>
        </div>
      </div>
    </nav>
  );
}
