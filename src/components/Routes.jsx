import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useState, useContext, createContext } from "react";
import Home from "./Home";
import Products from "./Products";

export const CartContext = createContext();

function useCart() {
  const [cartNumber, setCartNumber] = useState(0);

  function clickHandler() {
    setCartNumber((prev) => prev + 1);
  }

  return {cartNumber, clickHandler}
}

function AppRouter(){
  const {cartNumber, clickHandler} = useCart()

const routes = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/products", element: <Products /> },
]);

return(
  <CartContext.Provider value={cartNumber}>
     <RouterProvider router={routes}/>
  </CartContext.Provider>
)
}

export default AppRouter;
