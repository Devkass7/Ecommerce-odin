import "../styles/Header.css";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./CartContext";

export default function Header(props) {
    const {cartNumber} = useContext(CartContext)
  return (
    <nav>
      <div>
        <Link to="/">ClearPath Enterprise</Link>
      </div>

      <div className="navlinks">
        <div className="home">
          <Link to="/"></Link>
          <Link to="/" className="link">Home</Link>
        </div>
        <div className="product">
          <Link to="/products" ><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M21.03,11.05V19q0,0.82-0.59,1.41T19.03,21h-14Q4.2,21 3.61,20.41T3.03,19V11.05Q2.45,10.52 2.14,9.7T2.13,7.9L3.18,4.5q0.2-0.65 0.71-1.08T5.08,3h13.9q0.68,0 1.18,0.41T20.88,4.5l1.05,3.4q0.3,0.98-0.01,1.78q-0.31,0.8-0.89,1.38ZM14.23,10q0.67,0 1.02-0.46T15.53,8.5L14.98,5H13.03V8.7q0,0.53 0.35,0.91T14.23,10Zm-4.5,0q0.57,0 0.94-0.39q0.36-0.39 0.36-0.91V5H9.08L8.53,8.5Q8.43,9.1 8.79,9.55T9.73,10ZM5.28,10q0.45,0 0.79-0.33T6.48,8.85L7.03,5H5.08l-1,3.35Q3.93,8.85 4.24,9.42T5.28,10Zm13.5,0q0.72,0 1.05-0.58t0.15-1.07L18.93,5h-1.9l0.55,3.85q0.08,0.5 0.41,0.82T18.78,10ZM5.03,19h14V11.95Q18.9,12 18.86,12t-0.09,0q-0.68,0-1.19-0.23t-1.01-0.72q-0.45,0.45-1.02,0.7T14.33,12q-0.68,0-1.26-0.25t-1.04-0.7q-0.42,0.45-0.99,0.7T9.83,12Q9.1,12 8.51,11.75t-1.04-0.7q-0.53,0.53-1.04,0.74T5.28,12q-0.05,0-0.11,0T5.03,11.95V19Zm14,0h-14q0.08,0 0.14,0t0.11,0q0.65,0 1.16,0t1.04,0q0.22,0 0.49,0t0.56,0t0.63,0t0.68,0q0.32,0 0.63,0t0.59,0t0.54,0t0.45,0q0.45,0 1.04,0t1.26,0q0.32,0 0.63,0t0.59,0t0.55,0t0.49,0q0.5,0 1.01,0t1.19,0q0.05,0 0.09,0t0.16,0Z"/></svg></Link>
          <Link className="link" to="/products">Products</Link>
        </div>
        <div className="cart">
          <Link to= "/products"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M11,9V6H8V4h3V1h2V4h3V6H13V9H11ZM5.59,21.41Q5,20.83 5,20t0.59-1.41T7,18q0.83,0 1.41,0.59Q9,19.18 9,20T8.41,21.41Q7.83,22 7,22T5.59,21.41Zm10,0Q15,20.83 15,20t0.59-1.41T17,18t1.41,0.59Q19,19.18 19,20t-0.59,1.41T17,22t-1.41-0.59ZM1,4V2H4.28l4.25,9h7l3.9-7H21.7l-4.4,7.95q-0.27,0.5-0.74,0.78T15.55,13H8.1L7,15H19v2H7q-1.13,0-1.71-0.98T5.25,14.05L6.6,11.6L3,4H1Z"/></svg></Link>
          <Link className="link" to="/products">Cart</Link>
          <div className="cartCount">{cartNumber}</div>
        </div>
      </div>
    </nav>
  );
}
