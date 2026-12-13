import { createBrowserRouter } from "react-router-dom";
import { useState } from "react";
import Home from "./Home";
import Products from "./Products";


function Cart() {
  const [cartNumber, setCartNumber] = useState(0);

  function clickHandler() {
    setCartNumber((prev) => prev + 1);
  }

  return {cartNumber, clickHandler}
}

const {cartNumber, clickHandler} = Cart()

const routes = createBrowserRouter([
  { path: "/", element: <Home cart = {cartNumber} click ={clickHandler}/> },
  { path: "/products", element: <Products /> },
]);

export default routes;
