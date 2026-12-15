import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import Header from "../Header";
import Data from "../Data";
import Loader from "../Loader";
import { CartContext } from "../CartContext";
import "../styles/App.css"


export default function Home() {
  const storeItem = Data();
  const { clickHandler } = useContext(CartContext);

  return (
    <>
      <Header />
      <div className="main"></div>
      {storeItem < 1 ? (
        <Loader />
      ) : (
        <div>
          {storeItem.map((product) => (
            <div key={product.id}>
              <div className="product-card">
                <div className="product">
 <img src={product.image} alt={product.title} />
                <h3>{product.title}</h3>
                <p className="price">GH₵ {product.price}</p>

                  <div className="details">
                    <p>{product.description}</p>
                  </div>
                </div>
               
                <button className="add-to-cart" onClick={clickHandler}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
