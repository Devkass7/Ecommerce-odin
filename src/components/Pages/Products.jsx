import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import Header from "../Header";
import Data from "../Data";
import Loader from "../Loader";
import { CartContext } from "../CartContext";
import "../styles/App.css";

export default function Home() {
  const storeItem = Data();
  const { clickHandler } = useContext(CartContext);

  return (
    <>
      <Header />

      {storeItem < 1 ? (
        <Loader />
      ) : (
        <div className="main">
          {storeItem.map((product) => (
            <div key={product.id} className="product-card">
              <div className="productInfo">
                <div className="productImg">
                  <img src={product.image} alt={product.title} />
                </div>

                <div className="details">
                  <h3><b>{product.title}</b></h3>
                  <p className="price">GH₵ {product.price}</p>
                  <p>{product.description}</p>
                  <button className="add-to-cart" onClick={clickHandler}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
